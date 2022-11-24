<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FeedbackController extends Controller
{
    public function submitFeedback(Request $request) {
        $rule = [
            'message' => ['required'],
            'attach' => ['nullable', 'file'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        return response()->json([]);
    }
}
