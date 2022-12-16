<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Merchants\StripeMerchant;
use App\Models\Membership;
use App\Models\Price;
use App\Models\Referral;
use App\Models\Setting;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class FinanceController extends Controller
{
    public function requestWithdraw(Request $request) {
        $user = User::with([
            'profile',
            'withdrawals' => function($query) {
                $query->pending();
            }
        ])->find(auth()->id());
        $max = min($user['profile']['referral_balance'] ?? 0, 200);
        if ($max < 30) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'There is not enough balance to be withdrawn.'
            ]);
        }
        $rule = [
            'amount'         => ['required', 'numeric', "between:30,{$max}"],
            'country'        => ['required'],
            'currency'       => ['required'],
            'holder_name'    => ['required'],
            'bank_name'      => ['required'],
            'routing_number' => ['required'],
            'account_number' => ['required_without:iban'],
            'iban'           => ['required_without:account_number'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if (count($user['withdrawals'])) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'Another withdrawal is in progress. Cannot process current request.',
            ], 403);
        }
        $user->bank()->updateOrCreate([
            'user_id' => $user['id'],
        ], [
            'country'        => $request['country'],
            'currency'       => $request['currency'],
            'holder_name'    => $request['holder_name'],
            'bank_name'      => $request['bank_name'],
            'routing_number' => $request['routing_number'],
            'account_number' => $request['account_number'],
            'iban'           => $request['iban'],
        ]);
        $user->withdrawals()->create([
            'user_id'        => $user['id'],
            'amount'         => $request['amount'],
            'country'        => $request['country'],
            'currency'       => $request['currency'],
            'holder_name'    => $request['holder_name'],
            'bank_name'      => $request['bank_name'],
            'routing_number' => $request['routing_number'],
            'account_number' => $request['account_number'],
            'iban'           => $request['iban'],
            'status'         => 'pending',
        ]);
        $profile = $user['profile'];
        $profile['referral_balance'] = $profile['referral_balance'] - $request['amount'];
        $profile->save();
        return response()->json([
            'balance' => floatval($profile['referral_balance']),
        ]);
    }

    public function plans() {
        $plans = Membership::orderBy('order')->get([
            'id', 'name', 'description', 'price', 'period', 'unit', 'default',
        ]);
        return response()->json([
            'plans' => $plans,
        ]);
    }

    public function subscription(Request $request) {
        $user = User::with([
            'profile', 'membership', 'refer', 'refer.user', 'refer.user.profile'
        ])->find(auth()->id());
        if (($subscription = subscriptionDetails($user)) && $subscription['active']) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'You already subscribed.'
            ], 403);
        }
        $membership = Membership::find($request['membership']);
        if (!empty($subscription['active']) && $user['membership_id'] == $membership['id']) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'You already subscribed for this plan.'
            ], 403);
        }
        $rule = [
            'membership' => ['required', Rule::exists('memberships', 'id')->where(function ($query) {
                                            return $query->where('deleted_at', null);
                                        })
                            ],
            'name' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        if (!($token_id = $request['token'])) {
            return response()->json([
                'status' => 'Bad Request',
                'message' => 'Please input your card info.'
            ], 402);
        }
        $discounted_price = $membership['price'];
        if ($offer = getOffer($referral = Referral::find($request['offer']))
        ) {
            if ($offer['discount_type'] == '$') {
                $discounted_price -= $offer['discount'];
            } else {
                $discounted_price = floor($discounted_price * (1 - $offer['discount'] / 100));
            }
        }
        if ($discounted_price < 0) $discounted_price = 0;
        $stripe_error_message = 'We cannot process your request at the moment.';

        $stripe = new StripeMerchant();
        $token = $stripe->retrieveToken($token_id);
        if (!($token_id = ($token['id'] ?? null))) {
            return response()->json([
                'status' => $token['status'] ?? 'Stripe Error',
                'message' => $token['message'] ?? $stripe_error_message,
            ], 422);
        }
        if ($referral) {
            if ($referral['type'] == 'referral') {
                $_price = Price::referral()->where('membership_id', $membership['id'])->first();
            } else {
                $_price = Price::where('membership_id', $membership['id'])->where('offer_id', $referral['id'])->first();
            }
            $price_id = $_price['price_id'] ?? null;
        } else {
            $product = $stripe->retrieveProduct($membership['product_id']);
            $price_id = $product['default_price'] ?? null;
        }
        if ($price_id) {
            $price = $stripe->retrievePrice($price_id);
            $price_id = $price['id'] ?? null;
            $product_id = $price['product'] ?? null;
        }
        if (!$price_id || $price['unit_amount_decimal'] != $discounted_price * 100) {
            return response()->json([
                'status' => $product['status'] ?? ($price['status'] ?? 'Stripe Error'),
                'message' => $product['message'] ?? ($price['message'] ?? $stripe_error_message)
            ], 422);
        }
        $email = $user['email'];
        $name = $request['name'] ?? ($user['profile']['name'] ?? null);
        if ($customer_id = $user['customer_id']) {
            $customer = $stripe->retrieveCustomer($customer_id);
        }
        if (empty($customer['id'])) {
            $customer = $stripe->createCustomer([
                'email' => $email,
                'name' => $name
            ]);
        }
        if (!($customer_id = ($customer['id'] ?? null))) {
            return response()->json([
                'status' => $customer['status'] ?? 'Stripe Error',
                'message' => $customer['message'] ?? $stripe_error_message,
            ], 422);
        }
        $params = [
            'source' => $token_id,
        ];
        if ($customer['name'] != $name) {
            $params['name'] = $name;
        }
        $customer = $stripe->updateCustomer($customer_id, $params);
        if (!($customer_id = ($customer['id'] ?? null))) {
            return response()->json([
                'status' => $customer['status'] ?? 'Stripe Error',
                'message' => $customer['message'] ?? $stripe_error_message,
            ], 422);
        }
        if ($subscription) {
            $subscription = $stripe->retrieveSubscription($user['subscription_id']);
            if (empty($subscription['id']) || $subscription['status'] != 'active') $subscription = null;
        }
        if ($subscription) {
            if (!($subscriptionItem_id = ($subscription['items']['data'][0]['id'] ?? null))) {
                return response()->json([
                    'status' => 'Stripe Error',
                    'message' => $stripe_error_message,
                ], 422);
            }
            $subscriptionItem = $stripe->updateSubscriptionItemPrice($subscriptionItem_id, $price_id, [
                'membership' => $membership['id'],
                'offer' => $offer['referral_id'] ?? null,
            ]);
            if (empty($subscriptionItem['id'])) {
                return response()->json([
                    'status' => $subscriptionItem['status'] ?? 'Stripe Error',
                    'message' => $subscriptionItem['message'] ?? $stripe_error_message,
                ], 422);
            }
            $subscription = $stripe->resumeSubscription($subscription['id']);
            $start = false;
        } else {
            $subscription = $stripe->createSubscription($customer_id, $price_id, [
                'membership' => $membership['id'],
                'offer' => $offer['referral_id'] ?? null,
            ]);
            $start = true;
        }
        if (!($subscription_id = ($subscription['id'] ?? null))) {
            return response()->json([
                'status' => $subscription['status'] ?? 'Stripe Error',
                'message' => $subscription['message'] ?? $stripe_error_message,
            ], 422);
        }
        if ($subscription['status'] != 'active') {
            return response()->json([
                'status' => 'Stripe Error',
                'message' => 'Payment failed. Please try again.',
            ], 402);
        }
        if ($user['customer_id'] != $customer_id) {
            $user['customer_id'] = $customer_id;
        }
        $user['membership_id'] = $membership['id'];
        $user['membership_expired_at'] = $subscription['current_period_end'] * 1000;
        $user['subscription_id'] = $subscription_id;
        $user['subscription_price'] = $discounted_price;
        $user['subscription_active'] = true;
        $user['referral_id'] = null;
        $user->save();
        $user->profile()->updateOrCreate([
            'user_id' => $user['id'],
        ], [
            'name' => $name,
        ]);
        if ($referral && $referral['type'] == 'referral'
            && $user->transactions()->where('offer_id', $referral['id'])->doesntExist()
        ) {
            $referral_credit = Setting::getSetting('referral_credit');
            $profile = $referral['user']->profile()->firstOrNew();
            $profile['referral_balance'] = $profile['referral_balance'] + $referral_credit;
            $profile->save();
        }
        $user->transactions()->create([
            'customer_id' => $customer_id,
            'subscription_id' => $subscription_id,
            'invoice_id' => $start ? $subscription['latest_invoice'] : null,
            'price_id' => $price_id,
            'product_id' => $product_id ?? '',
            'amount' => $discounted_price,
            'membership_id' => $membership['id'],
            'offer_id' => $offer['referral_id'] ?? null,
            'period' => $membership['period'],
            'unit' => $membership['unit'],
            'started_at' => $subscription['current_period_start'] * 1000,
            'end_at' => $subscription['current_period_end'] * 1000,
            'type' => $start ? 'start' : 'renew',
        ]);
        return response()->json([
            'status' => 'OK',
            'renew_at' => $user['membership_expired_at'],
        ]);
    }

    public function cancelSubscription() {
        $user = auth()->user();
        if (!($subscription = subscriptionDetails($user)) || !$subscription['active']) {
            return response()->json([
                'status' => 'Forbidden'
            ], 403);
        }
        $stripe = new StripeMerchant();
        $subscription = $stripe->stopSubscription($user['subscription_id']);
        if ($subscription['id'] ?? null) {
            $user['subscription_active'] = false;
            $user->save();
            $user->transactions()->create([
                'customer_id' => $subscription['customer'],
                'subscription_id' => $subscription['id'],
                'invoice_id' => null,
                'price_id' => $subscription['plan']['id'],
                'product_id' => $subscription['plan']['product'],
                'amount' => $subscription['plan']['amount_decimal'] / 100,
                'membership_id' => $subscription['items']['data'][0]['metadata']['membership'] ?? ($subscription['metadata']['membership'] ?? 0),
                'offer_id' => $subscription['items']['data'][0]['metadata']['offer'] ?? ($membership['metadata']['offer'] ?? null),
                'period' => $subscription['plan']['interval_count'],
                'unit' => $subscription['plan']['interval'],
                'started_at' => $subscription['current_period_start'] * 1000,
                'end_at' => $subscription['current_period_end'] * 1000,
                'type' => 'cancel',
            ]);
        } else {
            return response()->json([
                'status' => $subscription['status'] ?? 'Stripe Error',
                'message' => $subscription['message'] ?? 'We cannot process your request at the moment.',
            ], 422);
        }
        return response()->json(null, 204);
    }

    public function webhook(Request $request) {
        logger($request);
        $webhookSecret = env('STRIPE_WEBHOOK_SECRET');
        if ($webhookSecret) {
            try {
                $event = \Stripe\Webhook::constructEvent(
                    $request->getContent(),
                    $request->header('stripe-signature'),
                    $webhookSecret
                );
            } catch (\Exception $e) {
                return response()->json([
                    'error' => $e->getMessage()
                ], 403);
            }
        } else {
            $event = $request;
        }
        $stripe = new StripeMerchant();
        $object = $event['data']['object'];
        switch ($event['type']) {
            case 'invoice.paid':
                if ($subscription_id = $object['subscription']) {
                    if ($object['billing_reason'] == 'subscription_create') {
                        try {
                            $payment_intent = $stripe->retrievePaymentIntent($object['payment_intent']);
                            $stripe->updateSubscriptionPaymentMethod($subscription_id, $payment_intent->payment_method);
                            logger('Default payment method set for subscription:' . $payment_intent->payment_method);
                        } catch (\Exception $e) {
                            logger($e->getMessage());
                            logger('️Falied to update the default payment method for subscription: ' . $subscription_id);
                        }
                    }
                    $customer_id = $object['customer'];
                    $invoice_id = $object['id'];
                    if (Transaction::where('customer_id', $customer_id)
                        ->where('invoice_id', $invoice_id)
                        ->doesntExist()
                    ) {
                        $user = User::withTrashed()->where('customer_id', $customer_id)->first();
                        $expired_at = ($object['period_end'] ?? 0) * 1000;
                        if ($user && $user['membership_expired_at'] < $expired_at) {
                            $user['membership_expired_at'] = $expired_at;
                            $user['subscription_id'] = $subscription_id;
                            $user['subscription_active'] = true;
                            $user->save();
                        }
                        Transaction::create([
                            'user_id' => $user['id'] ?? '',
                            'customer_id' => $customer_id,
                            'subscription_id' => $subscription_id,
                            'invoice_id' => $invoice_id,
                            'price_id' => $object['lines']['data'][0]['price']['id'] ?? '',
                            'product_id' => '',
                            'amount' => $object['lines']['data'][0]['price']['unit_amount'] ?? '',
                            'membership_id' => 1,
                            'offer_id' => null,
                            'period' => $object['lines']['data'][0]['price']['recurring']['interval_count'] ?? '',
                            'unit' => $object['lines']['data'][0]['price']['recurring']['interval'] ?? '',
                            'started_at' => ($object['period_start'] ?? 0) * 1000,
                            'end_at' => $expired_at,
                            'type' => 'recurring',
                        ]);
                    }
                }
                logger('Invoice paid: ' . $event['id']);
                break;
            case 'invoice.payment_failed':
                $customer_id = $object['customer'];
                $user = User::withTrashed()->where('customer_id', $customer_id)->first();
                if ($user) {
                    $user['membership_id'] = $user['membership_expired_at'] =
                    $user['subscription_id'] = $user['subscription_price'] =
                    $user['subscription_active'] = null;
                    $user->save();
                }
                logger('Invoice payment failed: ' . $event['id']);
                break;
            case 'invoice.finalized':
                logger('Invoice finalized: ' . $event['id']);
                break;
            case 'customer.subscription.deleted':
                $customer_id = $object['customer'];
                $user = User::withTrashed()->where('customer_id', $customer_id)->first();
                if ($user) {
                    $user['membership_id'] = $user['membership_expired_at'] =
                    $user['subscription_id'] = $user['subscription_price'] =
                    $user['subscription_active'] = null;
                    $user->save();
                }
                logger('Subscription canceled: ' . $event['id']);
                break;
            default:
        }
    }
}
