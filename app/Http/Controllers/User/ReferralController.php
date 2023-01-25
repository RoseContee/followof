<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReferralController extends Controller
{
    public function index() {
        $user = User::with([
            'profile',
            'referrals' => function($query) {
                $query->orderBy('default', 'desc');
            },
            'withdrawals' => function($query) {
                $query->pending();
            }
        ])->find(auth()->id());
        $referrals = [];
        foreach ($user['referrals'] as $referral) {
            $referral_link = '';
            if ($code = ($referral['code'] ?? null)) {
                if ($referral['default']) $referral_link = url("/?r={$code}");
                else $referral_link = url($code);
            }
            $referrals[] = [
                'link'      => $referral_link,
                'code'      => $code,
                'clicks'    => $referral['clicks'] ?? 0,
                'signups'   => $referral['signups'] ?? 0,
                'upgrades'  => $referral['upgrades'] ?? 0,
                'default'   => $referral['default'],
            ];
        }
        return response()->json([
            'referrals' => $referrals,
            'balance'   => floatval($user['profile']['referral_balance'] ?? 0),
            'withdrawal'=> count($user['withdrawals']) ? $user['withdrawals'][0] : null,
        ]);
    }

    public function create(Request $request) {
        $rule = [
            'code' => ['required', 'unique:referrals'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $code = $request['code'];
        $user = auth()->user();
        $referral = $user->referrals()->create([
            'user_id' => $user['id'],
            'code' => $code,
        ]);
        $referral_link = url($code);
        return response()->json([
            'link'      => $referral_link,
            'code'      => $code,
            'clicks'    => $referral['clicks'] ?? 0,
            'signups'   => $referral['signups'] ?? 0,
            'upgrades'  => $referral['upgrades'] ?? 0,
        ]);
    }

    public function destroy(Request $request) {
        $user = auth()->user();
        Referral::where('user_id', $user['id'])
            ->where('code', $request['code'])
            ->forceDelete();
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
