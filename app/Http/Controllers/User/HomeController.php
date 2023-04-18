<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Merchants\StripeMerchant;
use App\Models\Profile;
use App\Models\Referral;
use App\Models\Setting;
use App\Models\Sub;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HomeController extends Controller
{
    public function index(Request $request) {
        $user = User::with([
            'profile', 'profile.onlyfans', 'membership', 'refer', 'refer.user', 'refer.user.profile',
        ])->find(auth()->id());
        $offer = null;
        if (empty(($subscription = subscriptionDetails($user))['active'])
            && $user['referral_id']
            && ($referral = Referral::with(['user', 'user.profile'])->find($user['referral_id']))
            && $referral['user_id'] != $user['id']
        ) {
            $offer = getOffer($referral);
        }
        $has_pending_payment = false;
        if ($user['last_payment_intent']) {
            if (!$subscription || !$subscription['active']) {
                $stripe = new StripeMerchant();
                $paymentIntent = $stripe->retrievePaymentIntent($user['last_payment_intent']);
                if (!empty($paymentIntent['id'])
                    && !in_array($paymentIntent['status'], ['processing', 'canceled', 'succeeded'])
                    && !empty($paymentIntent['client_secret'])
                ) {
                    $has_pending_payment = true;
                }
            }
            if (!$has_pending_payment) {
                $user['last_payment_intent'] = null;
                $user->save();
            }
        }
        return response()->json([
            'email'         => $user['email'],
            'username'      => $user['profile']['username'] ?? null,
            'name'          => $user['profile']['name'] ?? null,
            'avatar'        => $user['profile']['onlyfans']['avatar'] ?? null,
            'subscription'  => $subscription,
            'trial_start'   => $user['trial_start'],
            'active'        => !empty($user['active']),
            'offer'         => $offer,
            'has_pending_payment' => $has_pending_payment,
        ]);
    }

    public function dashboard(Request $request) {
        $user = User::with([
            'profile', 'profile.onlyfans'
        ])->find(auth()->id());
        $profile = $user['profile'];
        $onlyfans = $user['profile']['onlyfans'] ?? null;
        $temp = getScanInterval(Setting::getSetting('scan_intervals'), $profile['scan_interval'] ?? null);
        $scan_intervals = $temp['scan_intervals'];
        $scan_interval = $temp['scan_interval'];
        $followed_active = $followed_expired = 0;
        if (($t = $request['t']) && $onlyfans) {
            try {
                if (date('Y-m-d', (int)($onlyfans['followed_at'] / 1e3)) == date('Y-m-d', (int)($t / 1e3))) {
                    $followed_active = $onlyfans['followed_active'];
                    $followed_expired = $onlyfans['followed_expired'];
                }
            } catch (\Exception $exception) {
            }
        }
        return response()->json([
            'active_followers'  => $onlyfans['active'] ?? '-',
            'expired_followers' => $onlyfans['expired'] ?? '-',
            'following'         => $onlyfans['following'] ?? '-',
            'follow_tool'       => !empty($profile['follow_tool']),
            'follow_active_subs'  => !empty($profile['follow_active_subs']),
            'follow_expired_subs' => !empty($profile['follow_expired_subs']),
            'follow_priority'   => $profile['follow_priority'] ?? 'expired',
            'follow_order'      => $profile['follow_order'],
            'daily_max_follow'  => $profile['daily_max_follow'] ?? '',
            'scan_tool'         => !empty($profile['scan_tool']),
            'scan_interval'     => $scan_interval,
            'scan_intervals'    => $scan_intervals,
            'scanned_at'        => $onlyfans['scanned_at'] ?? null,
            'time_waster_helper'=> !empty($profile['time_waster_helper']),

            'installed'         => !empty($onlyfans),
            'total_followed'    => intval($onlyfans['total_followed'] ?? 0),
            'followed_active'   => $followed_active,
            'followed_expired'  => $followed_expired,
        ]);
    }

    public function subs() {
        $user = User::with([
            'profile', 'profile.onlyfans',
            'profile.onlyfans.subs' => function ($query) {
				$query->orderBy('subscribe_at', 'desc');
			}
        ])->find(auth()->id());
        $subs = $user['profile']['onlyfans']['subs'] ?? [];
        $data = [];
        foreach ($subs as $sub) {
            if ($sub['onlyfans_id'] != ($user['profile']['onlyfans']['onlyfans_id'] ?? null)) continue;
            $status = ucfirst($sub['status']);
            if ($sub['error']) $status = 'Skipped - Error';
            else if (!$sub['allowed']) $status = 'Skipped - Force';
            else if ($status == 'Skipped') $status = 'Skipped - Premium';
            $data[] = [
                'onlyfans_id'   => $sub['onlyfans_id'],
                'sub_id'        => $sub['sub_id'],
                'avatar'        => $sub['avatar'],
                'name'          => $sub['name'],
                'username'      => $sub['username'],
                'displayName'   => $sub['displayName'],
                'active'        => !empty($sub['active']) ? 'Active' : 'Expired',
                'rebill'        => $sub['rebill'],
                'subscribe_at'  => $sub['subscribe_at'],
                'expired_at'    => $sub['expired_at'],
                'duration'      => $sub['duration'],
                'totalSumm'     => floatval($sub['totalSumm']),
                'subscribesSumm'=> floatval($sub['subscribesSumm']),
                'postsSumm'     => floatval($sub['postsSumm']),
                'messagesSumm'  => floatval($sub['messagesSumm']),
                'streamsSumm'   => floatval($sub['streamsSumm']),
                'tipsSumm'      => floatval($sub['tipsSumm']),
                'status'        => $status,
                'last_seen'     => $sub['last_seen'],
            ];
        }
        return response()->json($data);
    }

    public function updateSub(Request $request) {
        $profile = Profile::where('user_id', auth()->id())->first();
        $sub = Sub::where('onlyfans_id', $profile['onlyfans_id'] ?? null)
            ->where('sub_id', $request['sub_id'])
            ->first();
        if (!$sub) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $sub['allowed'] = !$sub['allowed'];
        $sub->save();
        $status = ucfirst($sub['status']);
        if (!$sub['allowed']) $status = 'Skipped - Force';
        else if ($status == 'Skipped') $status = 'Skipped - Premium';
        return response()->json([
            'status' => $status,
        ]);
    }

    public function saveProfile(Request $request) {
        $rule = [
            'follow_priority'   => ['in:expired,active'],
            'follow_order'      => ['in:0,1,2,3'],
            'daily_max_follow'  => ['nullable', 'integer', 'gt:0'],
            'scan_interval'     => ['integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->errors()->count()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $scan_intervals = Setting::getSetting('scan_intervals');
        $scan_interval = getScanInterval($scan_intervals, $request['scan_interval'], false);
        $user = auth()->user();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'follow_tool'           => !empty($request['follow_tool']),
            'follow_active_subs'    => !empty($request['follow_active_subs']),
            'follow_expired_subs'   => !empty($request['follow_expired_subs']),
            'follow_priority'       => $request['follow_priority'],
            'follow_order'          => $request['follow_order'],
            'daily_max_follow'      => $request['daily_max_follow'] ?: null,
            'scan_tool'             => !empty($request['scan_tool']),
            'scan_interval'         => $scan_interval,
            'time_waster_helper'    => !empty($request['time_waster_helper']),
        ]);
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
