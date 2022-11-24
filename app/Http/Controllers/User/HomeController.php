<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HomeController extends Controller
{
    public function index() {
        $user = auth()->user();
        $profile = $user->profile()->with(['onlyfans'])->firstOrCreate();
        $subscription = null;
        if ($membership = $user['membership']) {
            $subscription = [
                'name'          => $membership['name'],
                'description'   => $membership['description'],
                'origin_price'  => floatval($membership['origin_price']),
                'price'         => floatval($membership['price']),
                'follow_limit'  => $membership['follow_limit'],
                'expired_at'    => strtotime($user['membership_expired_at']),
            ];
        }
        return response()->json([
            'email' => $user['email'],
            'username' => $profile['username'],
            'subscription' => $subscription,
            'active' => !empty($user['active']),
        ]);
    }

    private function getScanInterval($setting, $scan_interval_value) {
        $scan_intervals = [];
        $intervals = explode(',', $setting ?? '6 hours,2 days');
        foreach ($intervals as $interval) {
            $scan_intervals[strtotime($interval, 0) * 1000] = $interval;
        }
        ksort($scan_intervals);
        $scan_interval = $last_interval = 0;
        foreach ($scan_intervals as $interval => $value) {
            if ($interval >= $scan_interval_value) {
                $scan_interval = $interval; break;
            }
            $last_interval = $interval;
        }
        if (!$scan_interval) $scan_interval = $last_interval;
        return [
            'scan_interval'  => $scan_interval,
            'scan_intervals' => $scan_intervals,
        ];
    }

    public function dashboard(Request $request) {
        $user = auth()->user();
        $subscription = null;
        if ($membership = $user['membership']) {
            $subscription = [
                'name'          => $membership['name'],
                'description'   => $membership['description'],
                'origin_price'  => floatval($membership['origin_price']),
                'price'         => floatval($membership['price']),
                'follow_limit'  => $membership['follow_limit'],
                'expired_at'    => $user['membership_expired_at'],
            ];
        }
        $profile = $user['profile'];
        $onlyfans = $profile['onlyfans'];
        $setting = Setting::getSetting([
            'chrome_store',
            'free_period', 'free_follow_limit', 'fetch_limit', 'scan_intervals',
        ]);

        $temp = $this->getScanInterval($setting['scan_intervals'], $profile['scan_interval']);
        $scan_intervals = $temp['scan_intervals'];
        $scan_interval = $temp['scan_interval'];
        $free_follow_limit = intval($setting['free_follow_limit'] ?? 25);
        $total_followed = intval($profile['total_followed']);
        if (!$subscription && $free_follow_limit < $total_followed) {
            $total_followed = $free_follow_limit;
        } else if ($subscription && $subscription['follow_limit'] && $subscription['follow_limit'] < $total_followed) {
            $total_followed = $subscription['follow_limit'];
        }
        $followed_active = $followed_expired = 0;
        if (($t = $request['t']) && $onlyfans) {
            try {
                if (date('Y-m-d', (int)($onlyfans['followed_at'] / 1e3)) != date('Y-m-d', (int)($t / 1e3))) {
                    $followed_active = $onlyfans['followed_active'];
                    $followed_expired = $onlyfans['followed_expired'];
                }
            } catch (\Exception $exception) {
            }
        }
        return response()->json([
            'username'          => $profile['username'],
            'active_followers'  => $onlyfans['active'] ?? '-',
            'expired_followers' => $onlyfans['expired'] ?? '-',
            'following'         => $onlyfans['following'] ?? '-',
            'chrome_store'      => $setting['chrome_store'],
            'subscription'      => $subscription,
            'follow_tool'       => !empty($profile['follow_tool']),
            'follow_active_subs'  => !empty($profile['follow_active_subs']),
            'follow_expired_subs' => !empty($profile['follow_expired_subs']),
            'follow_priority'   => $profile['follow_priority'],
            'daily_max_follow'  => $profile['daily_max_follow'],
            'scan_tool'         => !empty($profile['scan_tool']),
            'scan_interval'     => $scan_interval,
            'scan_intervals'    => $scan_intervals,
            'scanned_at'        => $onlyfans['scanned_at'] ?? null,

            'free_follow_limit' => $free_follow_limit,
            'total_followed'    => $total_followed,
            'followed_active'   => $followed_active,
            'followed_expired'  => $followed_expired,
        ]);
    }

    public function subs(Request $request) {
        $user = auth()->user();
        $profile = $user['profile'];
        $subs = $user->subs()
            ->where('subs.onlyfans_id', $profile['onlyfans_id'])
            ->paginate(25);
        return response()->json([
            'subs' => $subs,
        ]);
    }

    public function saveProfile(Request $request) {
        $rule = [
            'follow_priority'   => ['in:expired,active'],
            'daily_max_follow'  => ['nullable', 'integer'],
            'scan_interval'     => ['integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($request['daily_max_follow'] && $request['daily_max_follow'] < 0) {
            $validator->errors()->add('dail_max_follow', 'This value cannot be negative.');
        }
        if ($validator->errors()->count()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $setting = Setting::getSetting(['scan_intervals']);
        $temp = $this->getScanInterval($setting['scan_intervals'], $request['scan_interval']);
        $scan_interval = $temp['scan_interval'];
        $user = auth()->user();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'follow_tool' => !empty($request['follow_tool']),
            'follow_active_subs' => !empty($request['follow_active_subs']),
            'follow_expired_subs' => !empty($request['follow_expired_subs']),
            'follow_priority' => $request['follow_priority'],
            'daily_max_follow' => $request['daily_max_follow'] ?: null,
            'scan_tool' => !empty($request['scan_tool']),
            'scan_interval' => $scan_interval,
        ]);
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
