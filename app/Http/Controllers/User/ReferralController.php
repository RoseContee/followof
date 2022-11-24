<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Referral;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ReferralController extends Controller
{
    public function index() {
        $user = auth()->user();
        $referral_link = '';
        if (($referral = $user->referral_codes()->first()) && $referral['code']) {
            $referral_link = url('/')."?r={$referral['code']}";
        }
        return response()->json([
            'referral_link' => $referral_link
        ]);
    }

    public function create() {
        $user = auth()->user();
        do {
            $ref_code = str_shuffle(Str::random(6).$user['id']);
        } while (Referral::where('code', $ref_code)->exists());
        $referral = $user->referral_codes()->create(['code' => $ref_code]);
        $referral_link = url('/')."?r={$referral['code']}";
        return response()->json([
            'referral_link' => $referral_link
        ]);
    }
}
