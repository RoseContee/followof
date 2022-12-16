<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Log;
use Illuminate\Http\Request;

class LogsController extends Controller
{
    public function index() {
        $logs = Log::with([
            'user' => function ($query) {
                $query->withTrashed();
            }, 'user.profile', 'api_log'
        ])->orderBy('created_at', 'desc')
            ->get();
        $data = [];
        foreach ($logs as $log) {
            $error = $log['log'];
            if ($log['api_log']) {
            }
            $data[] = [
                'id'         => $log['id'],
                'email'      => $log['user']['email'] ?? '',
                'username'   => $log['user']['profile']['username'] ?? '',
                'type'       => $log['type'],
                'log'        => $error,
                'created_at' => strtotime($log['created_at']),
            ];
        }
        return response()->json($data);
    }
}
