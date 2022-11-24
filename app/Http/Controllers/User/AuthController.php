<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    protected function tokenInfo($token) {
        return [
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'expires_in'   => auth()->factory()->getTTL() * 60,
        ];
    }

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
        return response()->json($this->tokenInfo($token));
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
        return response()->json($this->tokenInfo($token));
    }

    public function forgot(Request $request) {
    }

    public function reset(Request $request) {
    }

    public function register(Request $request) {
        $rule = [
            'email' => ['required', 'email', 'unique:users'],
            'password' => ['required', 'min:6']
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $ref_by = Referral::where('code', $request['r'])->first();
        $user = User::create([
            'email' => $request['email'],
            'password' => bcrypt($request['password']),
            'ref_by' => $ref_by['user_id'] ?? null,
            'active' => true,
        ]);
        $user->profile()->create();
        do {
            $ref_code = str_shuffle(Str::random(6).$user['id']);
        } while (Referral::where('code', $ref_code)->exists());
        $user->referral_codes()->create(['code' => $ref_code]);
        $token = auth()->attempt($request->only(['email', 'password']));
        return response()->json($this->tokenInfo($token));
    }
}
