<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\Faq;
use App\Models\Feedback;
use App\Models\Membership;
use App\Models\Referral;
use App\Models\Setting;
use App\Models\User;
use GuzzleHttp\Client;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class IndexController extends Controller
{
    public function country(Request $request) {
        try {
            $client = new Client();
            $response = $client->get('http://www.geoplugin.net/json.gp?ip='.$request->ip());
            $result = json_decode($response->getBody(), true);
        } catch(\Exception $exception) {}
        return response()->json([
            'country' => $result['geoplugin_countryCode'] ?? null,
            'timezone' => $result['geoplugin_timezone'] ?? null,
            'currency' => $result['geoplugin_currencyCode'] ?? null,
        ]);
    }

    public function settings() {
        $faqs = Faq::orderBy('order')->get(['type', 'question', 'answer']);
        $setting = Setting::getSetting([
            'chrome_store', 'referral_discount', 'referral_credit', //'free_follow_limit',
        ]);
        $offer = getOffer(Referral::with(['user', 'user.profile'])->default()->first());
        $announcement = Announcement::default()->first(['id', 'title', 'description', 'allow_close']);
        return response()->json([
            'chrome_store'      => $setting['chrome_store'],
            'referral_discount' => intval($setting['referral_discount']),
            'referral_credit'   => intval($setting['referral_credit']),
            //'free_follow_limit' => intval($setting['free_follow_limit']),
            'faqs'              => $faqs,
            'offer'             => $offer,
            'announcement'      => $announcement,
        ]);
    }

    public function tracking(Request $request) {
        if ($request['track'] == 'offer') {
            $offer = null;
            if (($code = $request['r'])
                && ($referral = Referral::with(['user', 'user.profile'])->where('code', $code)->first())
                && ($referral['type'] == 'offer' || ($referral['user']['active'] ?? false))
                && (!auth()->check()
                    || (($user = User::with(['membership'])->find(auth()->id()))
                        && empty(subscriptionDetails($user)['active'])
                        && $referral['user_id'] != $user['id']
                    )
                )
            ) {
                $referral['clicks'] = $referral['clicks'] + 1;
                $referral->save();
                $offer = getOffer($referral);
            }
            return response()->json([
                'offer' => $offer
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
        $user = auth()->user();
        Feedback::create([
            'user_id' => $user['id'] ?? null,
            'email'   => $request['email'],
            'content' => $request['message'],
        ]);
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function signinfo() {
        return response()->json([
            'signinfo' => Setting::getSetting('signinfo_link')
        ]);
    }
}
