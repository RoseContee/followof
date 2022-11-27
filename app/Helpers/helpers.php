<?php
if (!function_exists('tokenInfo')) {
    /**
     * @param $token
     * @return array
     */
    function accessTokenInfo($token) {
        return [
            'access_token' => $token,
            'token_type'   => 'Bearer',
            'expires_in'   => auth()->factory()->getTTL() * 60,
        ];
    }
}

if (!function_exists('protectEmail')) {
    /**
     * @param $email
     * @return string
     */
    function protectEmail($email) {
        $temp = explode('@', $email);
        return substr($temp[0], 0, 2).'**'.substr($temp[0], -1).'@'.$temp[1];
    }
}

if (!function_exists('getOfferMessage')) {
    /**
     * @param $referral
     * @param null|mixed $discount
     * @return string
     */
    function getOfferMessage($referral, $discount = null) {
        if (!$referral) return null;
        if ($referral['type'] == 'offer') {
            $message = "You've received {$referral['description']}";
        } else {
            $refer = $referral['user'];
            if (!($ref_by = ($refer['profile']['username'] ?? null))) {
                $ref_by = protectEmail($refer['email']);
            }
            $message = "You've received a {$discount}% LIFETIME DISCOUNT because you got referred by {$ref_by}";
        }
        return $message;
    }
}

if (!function_exists('subscriptionDetails')) {
    function subscriptionDetails($user) {
        if ($membership = $user['membership']) {
            $subscription = [
                'name'          => $membership['name'],
                'description'   => $membership['description'],
                'follow_limit'  => intval($membership['follow_limit']) ?: null,
                'price'         => floatval($user['membership_price']),
                'expired_at'    => strtotime($user['membership_expired_at']) * 1000,
                'active'        => $user['membership_active'],
            ];
        }
        return $subscription ?? null;
    }
}

if (!function_exists('getScanInterval')) {
    /**
     * @param $setting
     * @param $scan_interval_value
     * @return array
     */
    function getScanInterval($setting, $scan_interval_value) {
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
}
