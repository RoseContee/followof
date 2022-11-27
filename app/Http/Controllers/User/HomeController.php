<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HomeController extends Controller
{
    public function index() {
        $user = auth()->user()->with([
            'profile', 'membership', 'refer', 'refer.user'
        ])->first();
        $offer = null;
        if (!($subscription = subscriptionDetails($user))
            && ($referral = $user['refer'])
            && (($referral['type'] == 'offer' && !($referral_discount = null))
                || (($referral['user']['active'] ?? false)
                    && ($referral_discount = Setting::getSetting('referral_discount'))
                )
            )
        ) {
            $offer = getOfferMessage($referral, $referral_discount);
        }
        return response()->json([
            'email'         => $user['email'],
            'username'      => $user['profile']['username'] ?? null,
            'subscription'  => $subscription,
            'active'        => !empty($user['active']),
            'offer'         => $offer,
        ]);
    }

    public function dashboard(Request $request) {
        $user = auth()->user()->with([
            'profile', 'profile.onlyfans'
        ])->first();
        $profile = $user['profile'];
        $onlyfans = $user['profile']['onlyfans'] ?? null;
        $temp = getScanInterval(Setting::getSetting('scan_intervals'), $profile['scan_interval']);
        $scan_intervals = $temp['scan_intervals'];
        $scan_interval = $temp['scan_interval'];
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
            'follow_tool'       => !empty($profile['follow_tool']),
            'follow_active_subs'  => !empty($profile['follow_active_subs']),
            'follow_expired_subs' => !empty($profile['follow_expired_subs']),
            'follow_priority'   => $profile['follow_priority'],
            'daily_max_follow'  => $profile['daily_max_follow'],
            'scan_tool'         => !empty($profile['scan_tool']),
            'scan_interval'     => $scan_interval,
            'scan_intervals'    => $scan_intervals,
            'scanned_at'        => $onlyfans['scanned_at'] ?? null,

            'installed'         => !empty($onlyfans),
            'total_followed'    => intval($profile['total_followed']),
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
        $temp = getScanInterval(Setting::getSetting('scan_intervals'), $request['scan_interval']);
        $scan_interval = $temp['scan_interval'];
        $user = auth()->user();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'follow_tool'           => !empty($request['follow_tool']),
            'follow_active_subs'    => !empty($request['follow_active_subs']),
            'follow_expired_subs'   => !empty($request['follow_expired_subs']),
            'follow_priority'       => $request['follow_priority'],
            'daily_max_follow'      => $request['daily_max_follow'] ?: null,
            'scan_tool'             => !empty($request['scan_tool']),
            'scan_interval'         => $scan_interval,
        ]);
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
