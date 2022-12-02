<?php

namespace App\Http\Controllers\Extension;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LogController extends Controller
{
    public function saveIntervalLog(Request $request) {
        $rule = [
            'type'  => ['in:error,info'],
            'log'   => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request'
            ], 400);
        }
        auth()->user()->logs()->create($request->only([
            'type', 'log'
        ]));
        return response()->json(null, 204);
    }

    public function saveAPILog(Request $request) {
        $rule = [
            'site'      => ['in:followof,onlyfans'],
            'url'       => ['required'],
            'method'    => ['required'],
            'status'    => ['required', 'integer']
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request'
            ], 400);
        }
        $user = auth()->user();
        $api_log = $user->api_logs()->create($request->only([
            'site', 'url', 'method', 'body', 'status', 'response',
        ]));
        $user->logs()->create([
            'type' => 'error',
            'log' => '',
            'api_log_id' => $api_log['id'],
        ]);
        return response()->json(null, 204);
    }
}
