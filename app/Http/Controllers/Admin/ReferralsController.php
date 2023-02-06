<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Merchants\StripeMerchant;
use App\Models\Membership;
use App\Models\Price;
use App\Models\Referral;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class ReferralsController extends Controller
{
    public function index() {
        $membership = Membership::default()->first();
        if (!$membership && ($membership = Membership::first())) {
            $membership['default'] = true;
            $membership->save();
        }
        if ($membership) {
            $membership['price'] = floatval($membership['price']);
            $membership['period'] = intval($membership['period']);
        }

        $settings = Setting::getSetting(['referral_discount', 'referral_credit']);
        $settings['referral_discount'] = floatval($settings['referral_discount']);
        $settings['referral_credit'] = floatval($settings['referral_credit']);

        $offers = Referral::offer()->withTrashed()->get();
        return response()->json([
            'plan' => $membership,
            'settings' => $settings,
            'offers' => $offers,
        ]);
    }

    public function savePrices(Request $request) {
        $rule = [
            'base_price' => ['required', 'numeric', 'gt:0'],
            'referral_discount' => ['nullable', 'numeric', 'gte:0', 'lte:100'],
            'referral_credit' => ['nullable', 'numeric', 'gte:0'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->errors()->count()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $membership = Membership::default()->first();
        if (!$membership && ($membership = Membership::first())) {
            $membership['default'] = true;
            $membership->save();
        }
        $origin_price = $membership['price'] ?? null;
        $base_price = $request['base_price'];
        $referral_discount = $request['referral_discount'];
        $referral_credit = $request['referral_credit'];
        $discounted_price = floor($base_price * (1 - $referral_discount / 100));
        if ($discounted_price < 0) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => [
                    'referral_discount' => [
                        'The referral discount must be less than 100.'
                    ]
                ]
            ], 400);
        }

        $stripe = new StripeMerchant();

        //Membership base price update start
        $need_update_price = true;
        if ($product_id = ($membership['product_id'] ?? null)) {
            $product = $stripe->retrieveProduct($product_id);
            if ($product_id = ($product['id'] ?? null)) {
                $price = $stripe->retrievePrice($product['default_price']);
                $need_update_price = ($price['unit_amount_decimal'] ?? null) != $base_price * 100
                    || ($price['recurring']['interval_count'] ?? null) != 1
                    //|| ($price['recurring']['interval'] ?? null) != 'month';
                    || ($price['recurring']['interval'] ?? null) != 'day';
            }
        }
        $plan = [
            'price' => $base_price,
            'period' => $membership['period'] ?? 1,
            //'unit' => $membership['unit'] ?? 'month',
            'unit' => $membership['unit'] ?? 'day',
            'default' => true,
        ];
        if (!$product_id) {
            $product = $stripe->createProduct($plan);
        } else if ($need_update_price) {
            $product = $stripe->updateProductPrice($product_id, $plan);
        }
        if (empty($product['id'])) {
            return response()->json([
                'status' => $product['status'] ?? 'Stripe Error',
                'message' => $product['message'] ?? 'Error creating/updating the product in Stripe.'
            ], 422);
        }
        $product_id = $plan['product_id'] = $product['id'];
        if (!$membership) $membership = Membership::create($plan);
        else Membership::where('id', $membership['id'])->update($plan);
        //Membership base price update end

        //Update offers price start
        if ($origin_price != $base_price) {
            $offers = Referral::offer()->withTrashed()->get();
            foreach ($offers as $offer) {
                $amount = $offer['discount'];
                if ($offer['discount_type'] == '$') {
                    $offer_discount_price = $base_price - $amount;
                } else {
                    $offer_discount_price = floor($base_price * (1 - $amount / 100));
                }
                if ($offer_discount_price < 0) {
                    $offer->forceDelete();
                    continue;
                }
                $price = $stripe->createPrice($product_id, [
                    'price' => $offer_discount_price,
                    'period' => $membership['period'],
                    'unit' => $membership['unit'],
                ]);
                if (!($price_id = ($price['id'] ?? null))) {
                    $offer->forceDelete();
                    continue;
                }
                Price::updateOrCreate([
                    'membership_id' => $membership['id'],
                    'offer_type' => 'offer',
                    'offer_id' => $offer['id'],
                ], [
                    'price_id' => $price_id,
                    'price' => $offer_discount_price,
                ]);
            }
        }
        //Update offers price end

        //Referral discount price update start
        $need_update_price = true;
        $referral_price = Price::referral()->where('membership_id', $membership['id'])->first();
        if ($price_id = ($referral_price['price_id'] ?? null)) {
            $price = $stripe->retrievePrice($price_id);
            $price_id = $price['id'] ?? null;
            $need_update_price = ($price['unit_amount_decimal'] ?? null) != $discounted_price * 100
                || ($price['recurring']['interval_count'] ?? null) != 1
                //|| ($price['recurring']['interval'] ?? null) != 'month';
                || ($price['recurring']['interval'] ?? null) != 'day';
        }
        if (!$price_id || $need_update_price) {
            $price = $stripe->createPrice($product_id, [
                'price' => $discounted_price,
                'period' => $membership['period'],
                'unit' => $membership['unit'],
            ]);
            if (!($price_id = ($price['id'] ?? null))) {
                return response()->json([
                    'status' => $price['status'] ?? 'Stripe Error',
                    'message' => $price['message'] ?? 'Error creating the price in Stripe.'
                ], 422);
            }
        }
        Price::updateOrCreate([
            'membership_id' => $membership['id'],
            'offer_type' => 'referral'
        ], [
            'price_id' => $price_id,
            'offer_id' => null,
            'price' => $discounted_price,
        ]);
        //Referral discount price update end

        Setting::saveSetting([
            'referral_discount' => $referral_discount,
            'referral_credit' => $referral_credit
        ]);

        // Check Webhook
        $webhook = $this->checkWebhook();
        if (empty($webhook['url'])) {
            return response()->json([
                'status' => $webhook['status'] ?? 'Stripe Error',
                'message' => $webhook['message'] ?? 'Error creating the webhook in Stripe.'
            ], 422);
        }
        // End Check Webhook
        return response()->json([
            'status' => 'OK',
        ]);
    }

    public function store(Request $request) {
        $rule = [
            'link'  => ['required', Rule::unique('referrals', 'code')->where(function($query) {
                                        return $query->where('type', 'offer');
                                    })
                        ],
            'discount_type' => ['in:$,%'],
            'amount'        => ['numeric', 'gte:0'],
            'description'   => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->errors()->count()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $membership = Membership::default()->first();
        if (!$membership && ($membership = Membership::first())) {
            $membership['default'] = true;
            $membership->save();
        }
        if (!$membership) {
            return response()->json([
                'status' => 'Not Acceptable',
                'message' => 'Please input base price first.',
            ], 406);
        }

        $stripe = new StripeMerchant();

        $base_price = $membership['price'];
        $discount_type = $request['discount_type'];
        $amount = $request['amount'];
        if ($discount_type == '$') {
            $offer_discount_price = $base_price - $amount;
        } else {
            $offer_discount_price = floor($base_price * (1 - $amount / 100));
        }
        if ($offer_discount_price < 0) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => [
                    'amount' => [
                        $discount_type == '$' ? "The amount must be less than base price({$base_price})."
                                              : 'The amount must be less than 100.'
                    ]
                ]
            ], 400);
        }
        $product = $stripe->retrieveProduct($membership['product_id']);
        $product_id = ($product['id'] ?? null);
        if (!$product_id) {
            return response()->json([
                'status' => 'Not Acceptable',
                'message' => 'Please set base price again.',
            ], 406);
        }
        $price = $stripe->createPrice($product_id, [
            'price' => $offer_discount_price,
            'period' => $membership['period'],
            'unit' => $membership['unit'],
        ]);
        if (!($price_id = ($price['id'] ?? null))) {
            return response()->json([
                'status' => $price['status'] ?? 'Stripe Error',
                'message' => $price['message'] ?? 'Error creating the price in Stripe.'
            ], 422);
        }
        $offer = Referral::create([
            'type' => 'offer',
            'user_id' => null,
            'code' => $request['link'],
            'description' => $request['description'],
            'discount' => $amount,
            'discount_type' => $discount_type,
        ]);
        Price::updateOrCreate([
            'membership_id' => $membership['id'],
            'offer_type' => 'offer',
            'offer_id' => $offer['id'],
        ], [
            'price_id' => $price_id,
            'price' => $offer_discount_price,
        ]);
        return response()->json($offer);
    }

    public function update(Request $request, $id) {
        if ($request['type'] == 'default') {
            Referral::withTrashed()->where('default', true)->update(['default' => false]);
            Referral::offer()->where('id', $id)->update(['default' => true]);
        } else if ($request['type'] == 'disable-default') {
            Referral::offer()->where('id', $id)->update(['default' => false]);
        } else if ($request['type'] == 'pause') {
            Referral::offer()->where('id', $id)->delete();
        } else if ($request['type'] == 'active') {
            Referral::offer()->withTrashed()->where('id', $id)->restore();
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function destroy($id) {
        Referral::withTrashed()->where('id', $id)->forceDelete();
        return response()->json(null, 204);
    }

    private function checkWebhook() {
        $stripe = new StripeMerchant();
        $url = route('stripe-webhook');
        $exists = false;
        $starting_after = null;
        do {
            $webhooks = $stripe->listAllWebhook($starting_after);
            if (!empty($webhooks['status'])) return $webhooks;
            foreach ($webhooks['data'] as $webhook) {
                if ($webhook['url'] === $url) {
                    $exists = true; break;
                }
                $starting_after = $webhook['id'];
            }
        } while(!$exists && $webhooks['has_more']);
        if (!$exists) $webhook = $stripe->createWebhook($url);
        return $webhook;
    }
}
