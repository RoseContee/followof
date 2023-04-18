<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettingsController extends Controller
{
    public function usage() {
        $dir = PHP_OS === 'WINNT' ? 'C:' : '/';
        $total_space = disk_total_space($dir);
        $free_space = disk_free_space($dir);
        $usage_space = $total_space - $free_space;
        $usage = round($usage_space / 1024 / 1024/ 1024, 2);
        $total = round($total_space / 1024 / 1024 / 1024, 2);
        $percent = $total == 0 ? 0 : round($usage / $total * 100, 2);
        return response()->json([
            'usage' => $usage,
            'total' => $total,
            'percent' => $percent,
        ]);
    }

    public function index() {
        $settings = Setting::getSetting();
        return response()->json($settings);
    }

    public function saveSetting(Request $request) {
        $rule = [
            'contact_email' => ['required','email'],
            'feedback_email' => ['required','email'],
            'chrome_store' => ['required', 'url'],
            'free_period' => ['required', 'integer', 'min:1'],
            //'free_follow_limit' => ['required', 'integer', 'min:1'],
            'fetch_limit' => ['required', 'integer', 'min:1'],
            'scan_intervals' => ['required'],
            'follow_min_interval' => ['required', 'integer', 'gt:0'],
            'follow_max_interval' => ['required', 'integer', 'gt:0'],
        ];
        $validator = Validator::make($request->all(), $rule);
        $follow_min_interval = $request['follow_min_interval'];
        $follow_max_interval = $request['follow_max_interval'];
        if ($follow_min_interval <= 0 || $follow_max_interval <= 0) {
            $validator->errors()->add('follow_interval', 'The follow interval must be positive.');
        } else if ($follow_min_interval > $follow_max_interval) {
            $validator->errors()->add('follow_interval', 'Min value must be less than max value.');
        }
        if ($validator->errors()->count()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $scan_intervals = $request['scan_intervals'];
        $intervals = explode(',', $scan_intervals);
        $scan_intervals = [];
        foreach ($intervals as $interval) {
            try {
                if (strtotime($interval, 0) > 0) {
                    $scan_intervals[] = $interval;
                }
            } catch(\Exception $exception) {
            }
        }
        $request['scan_intervals'] = implode(',', $scan_intervals);
        Setting::saveSetting($request->only([
            'contact_email', 'feedback_email', 'chrome_store', 'free_period', //'free_follow_limit',
            'fetch_limit', 'scan_intervals', 'follow_min_interval', 'follow_max_interval',
        ]));
        return response()->json([
            'status' => 'OK',
        ]);
    }

    public function updatePassword(Request $request) {
        $rule = [
            'old_password'  => ['required', 'current_password'],
            'password'      => ['required', 'min:6', 'confirmed'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $admin = auth('admin')->user();
        $admin['password'] = bcrypt($request['password']);
        $admin->save();
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
