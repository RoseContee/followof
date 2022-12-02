<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use Illuminate\Http\Request;

class FeedbacksController extends Controller
{
    public function index() {
        $feedbacks = Feedback::with(['user'])->orderBy('created_at', 'desc')->get();
        $data = [];
        foreach ($feedbacks as $feedback) {
            $attach = null;
            if ($feedback['attach'] && file_exists(public_path($feedback['attach']))) {
                $attach = asset('public/'.$feedback['attach']);
            }
            $data[] = [
                'user' => $feedback['user']['email'] ?? null,
                'content' => $feedback['content'],
                'attach' => $attach,
                'created_at' => strtotime($feedback['created_at']) * 1000,
            ];
        }
        return response()->json($data);
    }
}
