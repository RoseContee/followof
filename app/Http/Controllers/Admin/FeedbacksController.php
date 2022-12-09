<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use Illuminate\Http\Request;

class FeedbacksController extends Controller
{
    public function index() {
        $feedbacks = Feedback::with(['user', 'user.profile'])
            ->orderBy('created_at', 'desc')
            ->get();
        $data = [];
        foreach ($feedbacks as $feedback) {
            $attach = null;
            if ($feedback['attach'] && file_exists(public_path($feedback['attach']))) {
                $attach = asset('public/'.$feedback['attach']);
            }
            $data[] = [
                'user' => $feedback['user']['profile']['username'] ?? null,
                'email' => $feedback['user']['email'] ?? ($feedback['email'] ?? null),
                'content' => $feedback['content'],
                'attach' => $attach,
                'created_at' => strtotime($feedback['created_at']) * 1000,
            ];
        }
        Feedback::notRead()->update([
            'read' => true
        ]);
        return response()->json($data);
    }

    public function unReads() {
        $number = Feedback::notRead()->count();
        return response()->json([
            'number' => $number,
        ]);
    }

    public function markAsRead() {
        Feedback::notRead()->update([
            'read' => true
        ]);
        return response()->json(null, 204);
    }
}
