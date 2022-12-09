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
            'attach' => ['nullable', 'image', 'max:10240'],
        ];
        $validator = Validator::make($request->all(), $rule, [
            'attach.max' => 'The attach must not be greater than 10MB.'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $attach = null;
        if ($request->hasFile('attach')) {
            $attach = 'uploads/'.$request->file('attach')->store('feedbacks');
        }
        auth()->user()->feedbacks()->create([
            'content' => $request['message'],
            'attach' => $attach,
        ]);
        return response()->json(null, 204);
    }
}
