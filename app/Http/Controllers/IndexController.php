<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use App\Models\Membership;
use App\Models\Referral;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class IndexController extends Controller
{
    public function settings() {
        $faqs = Faq::orderBy('order')->get(['question', 'answer']);
        $setting = Setting::getSetting([
            'site_name', 'chrome_store', 'referral_discount', 'referral_credit',
            'free_period', 'free_follow_limit',
        ], [
            'referral_discount' => 50, 'referral_credit' => 50, 'free_follow_limit' => 25
        ]);
        $plans = Membership::orderBy('order')->get([
            'name', 'description', 'price', 'period', 'unit', 'follow_limit', 'default',
        ]);
        $offer = Referral::default()->first();
        return response()->json([
            'site_name'         => $setting['site_name'],
            'chrome_store'      => $setting['chrome_store'],
            'referral_discount' => intval($setting['referral_discount']),
            'referral_credit'   => intval($setting['referral_credit']),
            'free_period'       => $setting['free_period'],
            'free_follow_limit' => intval($setting['free_follow_limit']),
            'faqs'              => $faqs,
            'plans'             => $plans,
            'offer'             => getOfferMessage($offer ?? null),
        ]);
    }

    public function tracking(Request $request) {
        if ($request['track'] == 'offer') {
            if (($code = $request['r'])
                && ($referral = Referral::with(['user'])->where('code', $code)->first())
            ) {
                $referral['clicks'] = $referral['clicks'] + 1;
                $referral->save();

                $message = '';
                if (($referral['type'] == 'offer' && !($referral_discount = null))
                    || (($referral['user']['active'] ?? false)
                        && ($referral_discount = Setting::getSetting('referral_discount'))
                    )
                ) {
                    $message = getOfferMessage($referral, $referral_discount);
                }
                if (($user = auth()->user()) && !$user['membership_id']
                    && (($message && ($user['referral_id'] = $referral['id']))
                        || ($user['referral_id'] && !($user['referral_id'] = null))
                    )
                ) {
                    $user->save();
                }
                if ($message) {
                    return response()->json([
                        'offer' => [
                            'ref_by' => $referral['id'],
                            'message' => $message
                        ]
                    ]);
                }
            }
            return response()->json([
                'offer' => null
            ]);
        }
        return response()->json(null, 204);
    }

    public function contact(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
            'message' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad request',
                'errors' => $validator->errors()->messages(),
                'message' => 'Please fill out all required fields.'
            ], 400);
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
