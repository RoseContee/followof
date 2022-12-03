<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Http\Request;

class ReferralController extends Controller
{
    public function index() {
        $user = User::with([
            'profile', 'referral',
            'withdrawals' => function($query) {
                $query->pending();
            }
        ])->find(auth()->id());
        $referral = $user['referral'];
        $referral_link = '';
        if ($code = ($referral['code'] ?? null)) {
            $referral_link = url("/?r={$code}");
        }
        return response()->json([
            'referral_link' => $referral_link,
            'clicks'        => $referral['clicks'] ?? 0,
            'signups'       => $referral['signups'] ?? 0,
            'upgrades'      => $referral['upgrades'] ?? 0,
            'balance'       => floatval($user['profile']['referral_balance'] ?? 0),
            'withdrawal'    => count($user['withdrawals']) ? $user['withdrawals'][0] : null,
        ]);
    }

    public function create() {
        $user = auth()->user();
        $referral = $user->referral()->withTrashed()->updateOrCreate([
            'user_id' => $user['id'],
        ], [
            'code' => Referral::generateCode($user['id'])
        ]);
        $referral->restore();
        $referral_link = url("/?r={$referral['code']}");
        return response()->json([
            'referral_link' => $referral_link
        ]);
    }
}
