<?php
use App\Models\Setting;

if (!function_exists('assetURL')) {
    function assetURL($asset) {
        $public = '';
        //$public = 'public/';
        return asset($public . ltrim($asset, '/'));
    }
}

if (!function_exists('tokenInfo')) {
    function accessTokenInfo($token) {
        return [
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'expires_in'   => auth()->factory()->getTTL() * 60,
        ];
    }
}

if (!function_exists('protectEmail')) {
    function protectEmail($email) {
        $temp = explode('@', $email);
        return substr($temp[0], 0, 2).'**'.substr($temp[0], -1).'@'.$temp[1];
    }
}

if (!function_exists('getOffer')) {
    function getOffer($referral) {
        if (!$referral) return null;
        if ($referral['type'] == 'offer') {
            $discount = $referral['discount'];
            $type = $referral['discount_type'];
            $description = "You've received <b>{$referral['description']}</b>";
        } else if (($referral['user']['active'] ?? false)
            && ($referral_discount = Setting::getSetting('referral_discount'))
        ) {
            $discount = $referral_discount;
            $type = '%';
            $refer = $referral['user'];
            if (!($ref_by = $referral['name']) && !($ref_by = ($refer['profile']['username'] ?? null))) {
                $ref_by = protectEmail($refer['email']);
            }
            $description = "You've received <b>{$discount}% LIFETIME DISCOUNT</b> because you got referred by <b>{$ref_by}</b>";
        } else {
            return null;
        }
        return [
            'referral_id'   => $referral['id'],
            'discount'      => $discount,
            'discount_type' => $type,
            'description'   => $description,
        ];
    }
}

if (!function_exists('subscriptionDetails')) {
    function subscriptionDetails($user, $setting = null) {
        if ($user['upgraded']) {
            return [
                'price'      => 0,
                'expires_on' => null,
                'active'     => true,
            ];
        }
        if (!$user['membership']) {
            if ($user['trial_start']) {
                if (!$setting) $setting = Setting::getSetting(['free_period']);
                $free_period = $setting['free_period'] ?? 3;
                $now = strtotime('now');
                $trial_end = strtotime("+{$free_period} days", strtotime($user['trial_start']));
                if ($now < $trial_end) {
                    return [
                        'price'     => 0,
                        'trial_end' => $trial_end - $now,
                        'active'    => false,
                    ];
                }
            }
            return null;
        }
        if (($user['membership_expired_at'] && time() * 1000 > $user['membership_expired_at'])
            || !$user['subscription_id']
        ) {
            $expired = true;
            //Check subscription status manually
            if ($subscription_id = $user['subscription_id']) {
                $stripe = new \App\Merchants\StripeMerchant();
                $subscription = $stripe->retrieveSubscription($subscription_id);
                if (!empty($subscription['id']) && $subscription['status'] === 'active'
                    && ($expired_at = $subscription['current_period_end'] * 1000)
                    && $expired_at > $user['membership_expired_at']
                ) {
                    $expired = false;
                    $user['membership_expired_at'] = $expired_at;
                    $user->save();
                }
            }
            //End
            if ($expired) {
                $user['membership_id'] = $user['membership_expired_at'] =
                $user['subscription_id'] = $user['subscription_price'] =
                $user['subscription_active'] = null;
                $user->save();
                return null;
            }
        }
        return [
            'price'      => floatval($user['subscription_price']),
            'expires_on' => $user['membership_expired_at'],
            'active'     => !empty($user['subscription_active']),
        ];
    }
}

if (!function_exists('getScanInterval')) {
    function getScanInterval($scan_interval_values, $scan_interval_value, $both = true) {
        $scan_intervals = [];
        $intervals = explode(',', $scan_interval_values ?? '6 hours,2 days');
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
        if ($both) {
            return [
                'scan_interval'  => $scan_interval,
                'scan_intervals' => $scan_intervals,
            ];
        }
        return $scan_interval;
    }
}

if (!function_exists('onlyfansInfo')) {
    function onlyfansInfo($onlyfans) {
        if (!$onlyfans) return null;
        return [
            'id'                => $onlyfans['onlyfans_id'],
            'name'              => $onlyfans['name'],
            'username'          => $onlyfans['username'],
            'avatar'            => $onlyfans['avatar'],
            'subscribePrice'    => floatval($onlyfans['subscribePrice']),
            'performerTop'      => $onlyfans['performerTop'],
            'all'               => intval($onlyfans['all']),
            'active'            => intval($onlyfans['active']),
            'expired'           => intval($onlyfans['expired']),
            'following'         => intval($onlyfans['following']),
            'scanned_at'        => intval($onlyfans['scanned_at']),
            'total_followed'    => intval($onlyfans['total_followed']),
            'followed_active'   => intval($onlyfans['followed_active']),
            'followed_expired'  => intval($onlyfans['followed_expired']),
            'followed_at'       => intval($onlyfans['followed_at']),
        ];
    }
}

if (!function_exists('millisecondcmp')) {
    function millisecondcmp($time1, $time2) {
        return strcmp(date('Y-m-d', (int)($time1 / 1e3)), date('Y-m-d', (int)($time2 / 1e3)));
    }
}

if (!function_exists('recaptcha_verify')) {
    function recaptcha_verify($grecaptcha) {
        $secret_key = env('RECAPTCHA_SECRET_KEY');
        $response = \Illuminate\Support\Facades\Http::asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
            'secret' => $secret_key,
            'response' => $grecaptcha,
        ]);
        return !empty($response['success']);
    }
}
