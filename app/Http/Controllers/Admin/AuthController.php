<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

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
    }

    public function reset(Request $request) {
    }
}
