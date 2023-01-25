<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\PasswordReset;
use App\Notifications\ForgotPassword;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function login(Request $request) {
        $rule = [
            'email'    => ['required', 'email'],
            'password' => ['required']
        ];
        $need_recaptcha = $request->cookie('aAttempt') >= 3;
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
        if (!$token = auth('admin')->attempt($request->only(['email', 'password']))) {
            $validator->errors()->add('email', 'Credentials do not match.');
            return response()->json([
                'status' => 'Unauthorized',
                'errors' => $validator->errors()->messages()
            ], 401);
        }
        return response()->json(accessTokenInfo($token));
    }

    public function refreshToken(Request $request) {
        try {
            $token = auth('admin')->refresh();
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
            'email' => ['required', 'email', 'exists:admins'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $email = $request['email'];
        $admin = Admin::where('email', $email)->first();
        if (!$admin) {
            $validator->errors()->add('email', 'The selected email is invalid.');
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $reset = PasswordReset::admin()->where('email', $email)->first();
        if (!$reset || strtotime($reset['created_at']) <= strtotime('-15 minutes')) {
            $reset = PasswordReset::updateOrCreate([
                'type' => 'admin',
                'email' => $email
            ], [
                'token' => Str::random(32),
                'created_at' => now(),
            ]);
        }
        try {
            $admin->notify(new ForgotPassword($reset));
        } catch (\Exception $exception) {
            return response()->json([
                'status' => 'Internal server error'
            ], 500);
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function resetToken(Request $request) {
        if (!($token = $request['token'])
            || !($reset = PasswordReset::admin()->where('token', $token)->first())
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
            || !($reset = PasswordReset::admin()->where('token', $token)->first())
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
        $admin = Admin::where('email', $reset['email'])->first();
        $admin['password'] = bcrypt($request['password']);
        $admin->save();
        $reset->delete();
        return response()->json([
            'status' => 'OK',
        ]);
    }
}
