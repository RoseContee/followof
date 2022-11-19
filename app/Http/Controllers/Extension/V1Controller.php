<?php

namespace App\Http\Controllers\Extension;

use App\Http\Controllers\Controller;
use App\Models\Onlyfans;
use App\Models\Referral;
use App\Models\Setting;
use App\Models\Sub;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class V1Controller extends Controller
{
    public function login(Request $request) {
        $rule = [
            'email'    => ['required', 'email'],
            'password' => ['required']
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if (!auth()->attempt($request->only(['email', 'password']))) {
            $validator->errors()->add('email', 'Credentials do not match.');
            return response()->json([
                'status' => 'Unauthorized',
                'errors' => $validator->errors()->messages()
            ], 401);
        }
        $user = auth()->user();
        if (!$user['active']) {
            $validator->errors()->add('email', 'Your account has been deactivated.');
            return response()->json([
                'status' => 'Forbidden',
                'errors' => $validator->errors()->messages()
            ], 403);
        }
        return response()->json([
            'token' => $user->createToken('extension-'.$request['email'])->plainTextToken
        ]);
    }

    public function register(Request $request) {
        $rule = [
            'email'    => ['required', 'email', 'unique:users'],
            'password' => ['required', 'min:6']
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $today = date('Y-m-d');
        $ref_by = Referral::where('code', $request['r'])->where('expired_at', '<=', $today)->first();
        $user = new User();
        $user['email']    = $request['email'];
        $user['password'] = bcrypt($request['password']);
        $user['ref_by']   = $ref_by['user_id'] ?? null;
        $user['active']   = true;
        $user->save();
        $user->profile()->create();
        do {
            $ref_code = str_shuffle(Str::random(6).$user['id']);
        } while (Referral::where('code', $ref_code)->first());
        $lifetime = Setting::getSetting('referral_lifetime') ?? 30;
        $user->referral_codes()->create([
            'code'       => $ref_code,
            'expired_at' => date('Y-m-d', strtotime("+{$lifetime} days")),
        ]);
        return response()->json([
            'token' => $user->createToken('extension-'.$request['email'])->plainTextToken
        ], 201);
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
            'scan_intervals' => $scan_intervals,
            'scan_interval'  => $scan_interval,
        ];
    }

    private function getOnlyfansInfo($onlyfans) {
        return [
            'id'                => $onlyfans['onlyfans_id'],
            'name'              => $onlyfans['name'],
            'username'          => $onlyfans['username'],
            'avatar'            => $onlyfans['avatar'],
            'all'               => intval($onlyfans['all']),
            'active'            => intval($onlyfans['active']),
            'expired'           => intval($onlyfans['expired']),
            'following'         => intval($onlyfans['following']),
            'scanned_at'        => $onlyfans['scanned_at'],
            'followed_active'   => intval($onlyfans['followed_active']),
            'followed_expired'  => intval($onlyfans['followed_expired']),
            'followed_at'       => $onlyfans['followed_at'],
        ];
    }

    public function me(Request $request) {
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
                'expired_at'    => $user['membership_expired_at'],
            ];
        }

        $setting = Setting::getSetting([
            'signinfo_link',
            'free_period', 'free_follow_limit', 'fetch_limit', 'scan_intervals',
            'follow_min_interval', 'follow_max_interval',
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

        $onlyfans = $profile['onlyfans'];
        if ($t = $request['t']) {
            try {
                if (date('Y-m-d', (int)($onlyfans['followed_at'] / 1e3)) != date('Y-m-d', (int)($t / 1e3))) {
                    $onlyfans['followed_active'] = 0;
                    $onlyfans['followed_expired'] = 0;
                    $onlyfans->save();
                }
            } catch (\Exception $exception) {
            }
        }

        return response()->json([
            'email'             => $user['email'],
            'signinfo_link'     => $setting['signinfo_link'],
            'subscription'      => $subscription,
            'free_period'       => $setting['free_period'],
            'free_follow_limit' => $free_follow_limit,
            'free_expired_at'   => null,
            'fetch_limit'       => intval($setting['fetch_limit'] ?? 10),
            'scan_tool'         => !empty($profile['scan_tool']),
            'scan_intervals'    => $scan_intervals,
            'scan_interval'     => $scan_interval,
            'total_followed'    => $total_followed,
            'follow_tool'       => !empty($profile['follow_tool']),
            'can_follow'        => ($subscription && (!$subscription['follow_limit'] || $subscription['follow_limit'] > $total_followed))
                                    || (!$subscription && $free_follow_limit > $total_followed),
            'follow_active_subs'  => !empty($profile['follow_active_subs']),
            'follow_expired_subs' => !empty($profile['follow_expired_subs']),
            'follow_priority'   => $profile['follow_priority'],
            'daily_max_follow'  => $profile['daily_max_follow'],
            'follow_interval'   => [
                'min' => intval($setting['follow_min_interval'] ?? 30000),
                'max' => intval($setting['follow_max_interval'] ?? 90000),
            ],
            'onlyfans'  => $onlyfans ? $this->getOnlyfansInfo($onlyfans) : null,
            'active'    => !empty($user['active']),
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
        $setting = Setting::getSetting(['scan_intervals']);
        $temp = $this->getScanInterval($setting['scan_intervals'], $request['scan_interval']);
        $scan_interval = $temp['scan_interval'];
        $user = auth()->user();
        auth()->user()->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'follow_tool' => !empty($request['follow_tool']),
            'scan_tool' => !empty($request['scan_tool']),
            'scan_interval' => $scan_interval,
        ]);
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function attachOnlyfans(Request $request) {
        $rule = [
            'id'        => ['required', 'integer'],
            'name'      => ['required'],
            'username'  => ['required'],
            'avatar'    => ['nullable'],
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
        $accounts = Onlyfans::where('user_id', $user['id'])
            ->orWhere('onlyfans_id', $onlyfans_id)
            ->get();
        $error = ''; $onlyfans = null;
        foreach ($accounts as $account) {
            if ($account['onlyfans_id'] == $onlyfans_id && $account['user_id'] != $user['id']) {
                $error = "<b>{$username}</b> is being used by another account. Please log into that account to continue using the tool";
                break;
            } else if ($account['user_id'] == $user['id'] && $account['onlyfans_id'] != $onlyfans_id) {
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
        $onlyfans['name']     = $request['name'];
        $onlyfans['username'] = $username;
        $onlyfans['avatar']   = $request['avatar'];
        $onlyfans->save();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id']
        ], [
            'onlyfans_id' => $onlyfans_id
        ]);
        return response()->json($this->getOnlyfansInfo($onlyfans));
    }

    public function saveOnlyfanSubs($id, Request $request) {
        $rule = [
            'subs'                => ['required', 'array'],
            'subs.*.sub_id'       => ['required', 'integer'],
            'subs.*.name'         => ['required'],
            'subs.*.username'     => ['required'],
            'subs.*.subscribe_at' => ['nullable', 'integer'],
            'subs.*.expired_at'   => ['nullable', 'integer'],
            'subs.*.duration'     => ['required'],
            'subs.*.money_spent'  => ['required', 'numeric'],
            'subs.*.last_seen'    => ['nullable', 'integer'],
            'subs.*.status'       => ['required', 'in:followed,skipped,pending'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $user = auth()->user();
        if ($user->onlyfans()->where('onlyfans_id', $id)->doesntExist()) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $subs = $request['subs'];
        foreach ($subs as $sub) {
            Sub::updateOrCreate([
                'onlyfans_id'   => $id,
                'sub_id'        => $sub['sub_id'],
            ], [
                'name'          => $sub['name'],
                'username'      => $sub['username'],
                'avatar'        => $sub['avatar'],
                'active'        => $sub['active'],
                'subscribe_at'  => $sub['subscribe_at'],
                'expired_at'    => $sub['expired_at'],
                'duration'      => $sub['duration'],
                'money_spent'   => $sub['money_spent'],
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
            'all'        => ['required', 'integer'],
            'active'     => ['required', 'integer'],
            'expired'    => ['required', 'integer'],
            'following'  => ['required', 'integer'],
            'scanned_at' => ['required', 'integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $user = auth()->user();
        if (!($onlyfans = $user->onlyfans()->where('onlyfans_id', $id)->first())) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $onlyfans['all']                = $request['all'];
        $onlyfans['active']             = $request['active'];
        $onlyfans['expired']            = $request['expired'];
        $onlyfans['following']          = $request['following'];
        $onlyfans['scanned_at']         = $request['scanned_at'];
        $onlyfans->save();
        return response()->json($this->getOnlyfansInfo($onlyfans));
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
        $user = auth()->user();
        if (!($onlyfans = $user->onlyfans()->where('onlyfans_id', $id)->first())) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        Sub::where('onlyfans_id', $id)
            ->where('sub_id', $sub_id)
            ->update([
                'status' => 'followed'
            ]);

        $active = $request['active'];
        $onlyfans['following']          = $onlyfans['following'] + 1;
        $onlyfans['followed_active']    = $onlyfans['followed_active'] + ($active ? 1 : 0);
        $onlyfans['followed_expired']   = $onlyfans['followed_expired'] + ($active ? 0 : 1);
        $onlyfans['followed_at']        = $request['followed_at'];
        $onlyfans->save();

        $profile = $user->profile()->firstOrCreate();
        $profile['total_followed'] = $profile['total_followed'] + 1;
        $profile->save();

        return response()->json([
            'status' => 'OK'
        ]);
    }
}
