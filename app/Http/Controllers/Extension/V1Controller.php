<?php

namespace App\Http\Controllers\Extension;

use App\Http\Controllers\Controller;
use App\Models\Onlyfans;
use App\Models\Profile;
use App\Models\Setting;
use App\Models\Sub;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class V1Controller extends Controller
{
    public function me(Request $request) {
        $user = User::with([
            'profile', 'profile.onlyfans', 'membership'
        ])->find(auth()->id());
        $setting = Setting::getSetting([
            'free_period', //'free_follow_limit',
            'fetch_limit', 'scan_intervals',
            'follow_min_interval', 'follow_max_interval',
        ]);
        $subscription = subscriptionDetails($user, $setting);
        $profile = $user['profile'];
        $onlyfans = $profile['onlyfans'] ?? null;
        if ($onlyfans && ($t = $request['t'])) {
            try {
                if (millisecondcmp($onlyfans['followed_at'], $t) != 0) {
                    $onlyfans['followed_active'] = $onlyfans['followed_expired'] = 0;
                    $onlyfans->save();
                }
            } catch (\Exception $exception) {
            }
        }
        $temp = getScanInterval($setting['scan_intervals'], $profile['scan_interval']);
        $scan_intervals = $temp['scan_intervals'];
        $scan_interval = $temp['scan_interval'];

        return response()->json([
            'email'               => $user['email'],
            'subscription'        => $subscription,
            'trial_start'         => strtotime($user['trial_start']) * 1000,
            'scan_tool'           => !empty($profile['scan_tool']),
            'scan_interval'       => $scan_interval,
            'scan_intervals'      => $scan_intervals,
            //'follow_limit'        => intval($subscription ? 0 : $setting['free_follow_limit']),
            'follow_tool'         => !empty($profile['follow_tool']),
            'follow_active_subs'  => !empty($profile['follow_active_subs']),
            'follow_expired_subs' => !empty($profile['follow_expired_subs']),
            'follow_priority'     => $profile['follow_priority'],
            'follow_order'        => intval($profile['follow_order']),
            'daily_max_follow'    => $profile['daily_max_follow'],
            'time_waster_helper'  => !empty($profile['time_waster_helper']),
            'onlyfans'            => onlyfansInfo($onlyfans),
            'active'              => !empty($user['active']),
            'fetch_limit'         => intval($setting['fetch_limit']),
            'follow_min_interval' => intval($setting['follow_min_interval']),
            'follow_max_interval' => intval($setting['follow_max_interval']),
        ]);
    }

    public function saveProfile(Request $request) {
        $rule = [
            'follow_tool'   => ['boolean'],
            'scan_tool'     => ['boolean'],
            'scan_interval' => ['required', 'integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $scan_intervals = Setting::getSetting('scan_intervals');
        $scan_interval = getScanInterval($scan_intervals, $request['scan_interval'], false);
        $user = auth()->user();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'follow_tool'   => !empty($request['follow_tool']),
            'scan_tool'     => !empty($request['scan_tool']),
            'scan_interval' => $scan_interval,
        ]);
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function attachOnlyfans(Request $request) {
        $rule = [
            'id'            => ['required', 'integer'],
            'name'          => ['required'],
            'username'      => ['required'],
            'avatar'        => ['nullable'],
            'subscribePrice'=> ['required', 'numeric'],
            'performerTop'  => ['nullable', 'numeric'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $user = auth()->user();
        $onlyfans_id = $request['id'];
        $username = $request['username'];
        $accounts = Onlyfans::with(['user'])
            ->where('user_id', $user['id'])
            ->orWhere('onlyfans_id', $onlyfans_id)
            ->get();
        $error = ''; $onlyfans = null;
        foreach ($accounts as $account) {
            if ($account['user'] && $account['onlyfans_id'] == $onlyfans_id && $account['user_id'] != $user['id']) {
                $error = "<b>{$username}</b> is being used by another account on followof.com. Please log into that account to continue using the tool";
                break;
            } else if ($account['user'] && $account['user_id'] == $user['id'] && $account['onlyfans_id'] != $onlyfans_id) {
                $error = "This account is registered to <b>{$username}</b>, please log out and create a new account to run the tool for a different onlyfans user.";
            } else {
                $onlyfans = $account;
            }
        }
        if ($error) {
            return response()->json([
                'status' => 'Conflict',
                'message' => $error,
            ]);
        }
        if (!$onlyfans) {
            $onlyfans = new Onlyfans();
            $onlyfans['user_id']     = $user['id'];
            $onlyfans['onlyfans_id'] = $onlyfans_id;
        }
        $onlyfans['name']           = $request['name'];
        $onlyfans['username']       = $username;
        $onlyfans['avatar']         = $request['avatar'];
        $onlyfans['subscribePrice'] = $request['subscribePrice'];
        $onlyfans['performerTop']   = $request['performerTop'];
        $onlyfans->save();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'onlyfans_id' => $onlyfans_id,
            'username'    => $username,
        ]);
        return response()->json(onlyfansInfo($onlyfans));
    }

    public function saveOnlyfanSubs($id, Request $request) {
        $rule = [
            'subs'                  => ['required', 'array'],
            'subs.*.sub_id'         => ['required', 'integer'],
            'subs.*.name'           => ['required'],
            'subs.*.username'       => ['required'],
            'subs.*.rebill'         => ['required', 'in:-,On,Off'],
            'subs.*.subscribe_at'   => ['nullable', 'integer'],
            'subs.*.expired_at'     => ['nullable', 'integer'],
            'subs.*.duration'       => ['required'],
            'subs.*.totalSumm'      => ['required', 'numeric'],
            'subs.*.subscribesSumm' => ['required', 'numeric'],
            'subs.*.postsSumm'      => ['required', 'numeric'],
            'subs.*.messagesSumm'   => ['required', 'numeric'],
            'subs.*.streamsSumm'    => ['required', 'numeric'],
            'subs.*.tipsSumm'       => ['required', 'numeric'],
            'subs.*.last_seen'      => ['nullable', 'integer'],
            'subs.*.status'         => ['required', 'in:followed,skipped,pending'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $profile = Profile::where('user_id', auth()->id())->first();
        if (($profile['onlyfans_id'] ?? null) != $id) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        foreach ($request['subs'] as $sub) {
            Sub::updateOrCreate([
                'onlyfans_id'   => $id,
                'sub_id'        => $sub['sub_id'],
            ], [
                'name'          => $sub['name'],
                'username'      => $sub['username'],
                'displayName'   => $sub['displayName'],
                'avatar'        => $sub['avatar'],
                'active'        => $sub['active'],
                'rebill'        => $sub['rebill'],
                'subscribe_at'  => $sub['subscribe_at'],
                'expired_at'    => $sub['expired_at'],
                'duration'      => $sub['duration'],
                'totalSumm'     => $sub['totalSumm'],
                'subscribesSumm'=> $sub['subscribesSumm'],
                'postsSumm'     => $sub['postsSumm'],
                'messagesSumm'  => $sub['messagesSumm'],
                'streamsSumm'   => $sub['streamsSumm'],
                'tipsSumm'      => $sub['tipsSumm'],
                'last_seen'     => $sub['last_seen'],
                'status'        => $sub['status'],
            ]);
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function saveOnlyfansScan($id, Request $request) {
        $rule = [
            'subscribePrice'    => ['required', 'numeric'],
            'performerTop'      => ['nullable', 'numeric'],
            'lifetime_balance'  => ['nullable', 'numeric'],
            'pending_balance'   => ['nullable', 'numeric'],
            'all'               => ['required', 'numeric'],
            'active'            => ['required', 'numeric'],
            'expired'           => ['required', 'numeric'],
            'following'         => ['required', 'numeric'],
            'scanned_at'        => ['required', 'numeric'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $user = User::with(['profile.onlyfans'])->find(auth()->id());
        $onlyfans = $user['profile']['onlyfans'] ?? null;
        if (!$onlyfans || $onlyfans['onlyfans_id'] != $id) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $onlyfans['subscribePrice']  = $request['subscribePrice'];
        $onlyfans['performerTop']    = $request['performerTop'];
        $onlyfans['lifetime_balance']= $request['lifetime_balance'];
        $onlyfans['pending_balance'] = $request['pending_balance'];
        $onlyfans['payout_stats']    = $request['payout_stats'];
        $onlyfans['all']             = $request['all'];
        $onlyfans['active']          = $request['active'];
        $onlyfans['expired']         = $request['expired'];
        $onlyfans['following']       = $request['following'];
        $onlyfans['scanned_at']      = $request['scanned_at'];
        $onlyfans->save();
        return response()->json(onlyfansInfo($onlyfans));
    }

    public function checkSub($id, $sub_id) {
        $profile = Profile::where('user_id', auth()->id())->first();
        if (!$profile || $profile['onlyfans_id'] != $id
            || !($sub = Sub::where('onlyfans_id', $profile['onlyfans_id'])
                ->where('sub_id', $sub_id)
                ->first())
        ) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        return response()->json([
            'allowed' => !empty($sub['allowed'])
        ]);
    }

    public function saveOnlyfansFollow($id, $sub_id, Request $request) {
        $rule = [
            'active'      => ['boolean'],
            'followed_at' => ['required', 'integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $user = User::with(['profile.onlyfans'])->find(auth()->id());
        $onlyfans = $user['profile']['onlyfans'] ?? null;
        if (!$onlyfans || $onlyfans['onlyfans_id'] != $id) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        Sub::where('onlyfans_id', $id)
            ->where('sub_id', $sub_id)
            ->update(['status' => 'followed']);

        $active = $request['active'];
        $followed_at = $request['followed_at'];
        $onlyfans['following']          = $onlyfans['following'] + 1;
        $onlyfans['total_followed']      = $onlyfans['total_followed'] + 1;
        if (millisecondcmp($onlyfans['followed_at'], $followed_at) != 0) {
            $onlyfans['followed_active'] = $onlyfans['followed_expired'] = 0;
        }
        $onlyfans['followed_active']    = $onlyfans['followed_active'] + ($active ? 1 : 0);
        $onlyfans['followed_expired']   = $onlyfans['followed_expired'] + ($active ? 0 : 1);
        $onlyfans['followed_at']        = $followed_at;
        $onlyfans->save();

        return response()->json([
            'status'         => 'OK',
            'total_followed' => $onlyfans['total_followed'],
            'today_followed' => $onlyfans['followed_active'] + $onlyfans['followed_expired'],
            'active'         => $onlyfans['active'],
            'expired'        => $onlyfans['expired'],
            'following'      => $onlyfans['following'],
        ]);
    }

    public function skipError($id, Request $request) {
        $user = User::with(['profile.onlyfans'])->find(auth()->id());
        $onlyfans = $user['profile']['onlyfans'] ?? null;
        if (!$onlyfans || $onlyfans['onlyfans_id'] != $id) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        Sub::where('onlyfans_id', $id)
            ->where('sub_id', $request['sub_id'])
            ->update(['error' => true]);
        return response()->json([
            'status' => 'OK',
        ]);
    }

    public function updateFollowStatus($id, Request $request) {
        $user = User::with(['profile.onlyfans'])->find(auth()->id());
        $onlyfans = $user['profile']['onlyfans'] ?? null;
        if (!$onlyfans || $onlyfans['onlyfans_id'] != $id) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $status = $request['status'];
        if ($status === 'pending') {
            $update = [
                'status' => 'pending',
                'allowed' => false,
            ];
        } else if ($status === 'skipped') {
            $update = [
                'status' => 'pending',
                'allowed' => true,
            ];
        } else {
            return response()->json([
                'status' => 'Forbidden'
            ], 403);
        }
        Sub::where('onlyfans_id', $id)->where('sub_id', $request['sub_id'])
            ->update($update);
        $status = '';
        if ($sub = Sub::where('onlyfans_id', $id)->where('sub_id', $request['sub_id'])->first()) {
            $status = ucfirst($sub['status']);
            if (!$sub['allowed']) $status = 'Skipped - Force';
            else if ($status == 'Skipped') $status = 'Skipped - Premium';
        }
        return response()->json([
            'status' => 'OK',
            'fan_status' => $status,
        ]);
    }
}
