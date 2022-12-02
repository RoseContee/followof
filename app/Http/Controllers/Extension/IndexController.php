<?php

namespace App\Http\Controllers\Extension;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    public function settings() {
        $setting = Setting::getSetting([
            'signinfo_link', 'fetch_limit', 'follow_min_interval', 'follow_max_interval',
        ], [
            'signinfo_link'       => 'https://ofautofollower.com/pilot/onlyfans/signinfo.json',
            'fetch_limit'         => 10,
            'follow_min_interval' => 30000,
            'follow_max_interval' => 90000,
        ]);
        return response()->json([
            'signinfo_link'       => $setting['signinfo_link'],
            'fetch_limit'         => intval($setting['fetch_limit']),
            'follow_min_interval' => intval($setting['follow_min_interval']),
            'follow_max_interval' => intval($setting['follow_max_interval']),
        ]);
    }
}
