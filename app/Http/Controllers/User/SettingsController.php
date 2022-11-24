<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class SettingsController extends Controller
{
    public function updateAccount(Request $request) {
        $user = auth()->user();
        $profile = $user['profile'];
        $rule = [
            'username' => [$profile['username'] ? 'required' : 'nullable'],
            'email' => ['required', 'email', Rule::unique('users')->ignore($user['id'])],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $user['email'] = $request['email'];
        $user->save();

        if ($profile['username']) {
            $profile['username'] = $request['username'];
            $profile->save();
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function updatePassword(Request $request) {
        $rule = [
            'old_password' => ['required', 'current_password'],
            'password' => ['required', 'min:6', 'confirmed']
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $user['password'] = bcrypt($request['password']);
        $user->save();
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function closeAccount() {
        $user = auth()->user();
        $user->delete();
        return response()->json([
            'status' => 'Unauthorized',
        ], 401);
    }
}
