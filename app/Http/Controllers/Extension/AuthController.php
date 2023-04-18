<?php

namespace App\Http\Controllers\Extension;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use App\Models\User;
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
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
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

    public function register(Request $request) {
        $rule = [
            'email'    => ['required', 'email', 'unique:users'],
            'password' => ['required', 'min:6']
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        };
        $user = User::create([
            'email' => $request['email'],
            'password' => bcrypt($request['password']),
            'trial_start' => now(),
            'active' => true,
        ]);
        $user->profile()->create();
        $user->referrals()->create([
            'user_id' => $user['id'],
            'code' => Referral::generateCode($user['id']),
            'default' => 1,
        ]);
        $token = auth()->attempt($request->only(['email', 'password']));
        return response()->json(accessTokenInfo($token));
    }
}
