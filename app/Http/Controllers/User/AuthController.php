<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\PasswordReset;
use App\Models\Referral;
use App\Models\User;
use App\Notifications\ForgotPassword;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    public function login(Request $request) {
        $rule = [
            'email'    => ['required', 'email'],
            'password' => ['required'],
        ];
        $need_recaptcha = $request->cookie('attempt') >= 3;
        if ($need_recaptcha) {
            $rule['grecaptcha'] = ['required'];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if ($need_recaptcha && !recaptcha_verify($request['grecaptcha'])) {
            $validator->errors()->add('grecaptcha', 'Please verify you are not a robot.');
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if (!$token = auth()->attempt($request->only(['email', 'password']))) {
            $validator->errors()->add('email', 'Credentials do not match.');
            return response()->json([
                'status' => 'Unauthorized',
                'errors' => $validator->errors()->messages()
            ], 401);
        }
        $user = auth()->user();
        if (!$user['active']) {
            $validator->errors()->add('email', 'Your account has been deactivated.');
            return response()->json([
                'status' => 'Forbidden',
                'errors' => $validator->errors()->messages()
            ], 403);
        }
        return response()->json(accessTokenInfo($token));
    }

    public function refreshToken(Request $request) {
        try {
            $token = auth()->refresh();
        } catch (\Exception $exception) {
            return response()->json([
                'status' => 'Unauthorized',
                'message' => $exception->getMessage()
            ], 401);
        }
        return response()->json(accessTokenInfo($token));
    }

    public function forgot(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $email = $request['email'];
        $user = User::where('email', $email)->first();
        if ($user && $user['active']) {
            $reset = PasswordReset::user()->where('email', $email)->first();
            if (!$reset || strtotime($reset['created_at']) <= strtotime('-15 minutes')) {
                $reset = PasswordReset::updateOrCreate([
                    'type' => 'user',
                    'email' => $email
                ], [
                    'token' => Str::random(32),
                    'created_at' => now(),
                ]);
            }
            try {
                $user->notify(new ForgotPassword($reset));
            } catch (\Exception $exception) {
                return response()->json([
                    'status' => 'Internal server error'
                ], 500);
            }
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function resetToken(Request $request) {
        if (!($token = $request['token'])
            || !($reset = PasswordReset::user()->where('token', $token)->first())
        ) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        if (strtotime($reset['created_at']) <= strtotime('-15 minutes')) {
            return response()->json([
                'status' => 'Forbidden',
            ], 403);
        }
        return response()->json([
            'status' => 'OK',
        ]);
    }

    public function reset(Request $request) {
        if (!($token = $request['token'])
            || !($reset = PasswordReset::user()->where('token', $token)->first())
        ) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        if (strtotime($reset['created_at']) <= strtotime('-15 minutes')) {
            $reset->delete();
            return response()->json([
                'status' => 'Forbidden',
            ], 403);
        }
        $rule = [
            'password' => ['required', 'min:6', 'confirmed'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $user = User::where('email', $reset['email'])->first();
        $user['password'] = bcrypt($request['password']);
        $user->save();
        $reset->delete();
        return response()->json([
            'status' => 'OK',
        ]);
    }

    public function register(Request $request) {
        $rule = [
            'email' => ['required', 'email', 'unique:users'],
            'password' => ['required', 'min:6'],
            'country' => ['nullable', 'max:5'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if (($referral_id = $request['offer']) && ($referral = Referral::find($referral_id))) {
            $referral['signups'] = $referral['signups'] + 1;
            $referral->save();
        }
        $user = User::create([
            'email' => $request['email'],
            'password' => bcrypt($request['password']),
            'referral_id' => $referral['id'] ?? null,
            'signup_refer' => !empty($referral) && $referral['type'] === 'referral' ? $referral['user_id'] : null,
            'trial_start' => now(),
            'active' => true,
        ]);
        $user->profile()->create([
            'country' => $request['country'],
        ]);
        $user->referrals()->create([
            'user_id' => $user['id'],
            'code' => Referral::generateCode($user['id']),
            'default' => 1,
        ]);
        $token = auth()->attempt($request->only(['email', 'password']));
        return response()->json(accessTokenInfo($token));
    }
}
