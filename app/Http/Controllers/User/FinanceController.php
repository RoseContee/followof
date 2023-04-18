<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Merchants\StripeMerchant;
use App\Models\Membership;
use App\Models\Price;
use App\Models\Profile;
use App\Models\Referral;
use App\Models\SavedCard;
use App\Models\Setting;
use App\Models\Transaction;
use App\Models\User;
use App\Notifications\PaymentFailed;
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
            'id', 'price', 'period', 'unit', 'default',
        ]);
        $saved_card = SavedCard::where('user_id', auth()->id())->first();
        $paymentMethod = null;
        if ($saved_card) {
            $paymentMethod = [
                'id' => $saved_card['paymentMethod_id'],
                'brand' => $saved_card['brand'],
                'brand_icon' => assetURL('images/cards/'.$saved_card['brand_icon']),
                'last4' => $saved_card['last4'],
            ];
        }
        return response()->json([
            'plans' => $plans,
            'card' => $paymentMethod,
            'stripeKey' => config('stripe.public_key'),
        ]);
    }

    public function subscription(Request $request) {
        $user = User::with([
            'profile', 'membership', 'refer', 'refer.user', 'refer.user.profile'
        ])->find(auth()->id());
        $error_message = 'We cannot process your request at the moment. Please try again later!';
        if (($subscription = subscriptionDetails($user)) && $subscription['active']) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'You already subscribed.',
            ], 403);
        }
        if (!($membership = Membership::find($request['plan']))) {
            return response()->json([
                'status' => 'Internal server error',
                'message' => $error_message,
            ], 500);
        }
        /*if ($user['membership_id'] == $membership['id']) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'You already subscribed for this plan.',
            ], 403);
        }*/
        $stripe = new StripeMerchant();
        if ($subscription) {
            $subscription = $stripe->retrieveSubscription($user['subscription_id']);
            if (empty($subscription['id']) || $subscription['status'] != 'active') $subscription = null;
        }

        /*$rule = [
            'plan' => ['required', Rule::exists('memberships', 'id')->where(function ($query) {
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
        }*/

        $paymentMethod = $stripe->retrievePaymentMethod($request['paymentMethod']);
        if (!($paymentMethod_id = $paymentMethod['id'] ?? null)) {
            return response()->json([
                'status' => 'Bad Request',
                'message' => 'We are unable to process your payment.',
            ], 400);
        }

        /* Customer Manage Start */
        $email = $user['email'];
        $name = $request['name'] ?? ($user['profile']['name'] ?? null);
        if (!$name) {
            return response()->json([
                'status' => 'Internal server error',
                'message' => 'Something went wrong. Please reload the page and try again!',
            ], 500);
        }
        if (!$user['profile'] || $user['profile']['name'] != $name) {
            $user->profile()->updateOrCreate([
                'user_id' => $user['id'],
            ], [
                'name' => $name,
            ]);
        }
        if ($customer_id = $user['customer_id']) {
            $customer = $stripe->retrieveCustomer($customer_id);
        }
        if (empty($customer['id'])) {
            $customer = $stripe->createCustomer([
                'email' => $email,
                'name' => $name
            ]);
        } else if ($customer['name'] != $name) {
            $customer = $stripe->updateCustomer($customer_id, [
                'name' => $name,
            ]);
        }
        if (!($customer_id = ($customer['id'] ?? null))) {
            return response()->json([
                'status' => 'Internal server error',
                'message' => $error_message,
            ], 500);
        }
        if ($user['customer_id'] != $customer_id) {
            $user['customer_id'] = $customer_id;
            $user->save();
        }
        if ($subscription && $paymentMethod['customer'] != $customer_id) {
            $paymentMethod = $stripe->attachPaymentMethodToCustomer($paymentMethod_id, $customer_id);
            if (empty($paymentMethod['id'])) {
                return response()->json([
                    'status' => 'Internal server error',
                    'message' => $error_message,
                ], 500);
            }
        }
        /* Customer Mange End */

        /* Price Manage Start */
        $discounted_price = $membership['price'];
        if (($referral = Referral::with(['user', 'user.profile'])->find($request['o']))
            && ($user['id'] != $referral['user_id'] || ($referral = null))
            && ($offer = getOffer($referral))
        ) {
            if ($offer['discount_type'] == '$') {
                $discounted_price -= $offer['discount'];
            } else {
                $discounted_price = floor($discounted_price * (1 - $offer['discount'] / 100));
            }
        }
        if ($discounted_price < 0) $discounted_price = 0;
        if (!empty($offer)) {
            $_price = Price::where('offer_type', $referral['type'])
                ->where('membership_id', $membership['id'])
                ->where(function($query) use ($referral) {
                    if ($referral['type'] == 'offer') {
                        $query->where('offer_id', $referral['id']);
                    }
                })
                ->first();
            $price_id = $_price['price_id'] ?? null;
        } else {
            $product = $stripe->retrieveProduct($membership['product_id']);
            $price_id = $product['default_price'] ?? null;
        }
        if ($price_id) {
            $price = $stripe->retrievePrice($price_id);
            $price_id = $price['id'] ?? null;
        }
        if (!$price_id || $price['unit_amount_decimal'] != $discounted_price * 100) {
            return response()->json([
                'status' => 'Internal server error',
                'message' => $error_message,
            ], 500);
        }
        /* Price Manage End */

        /* Subscription Manage Start */
        if ($subscription) {
            $subItem = null;
            if ($price_id != ($subscription['items']['data'][0]['price']['id'] ?? null)) {
                if (!($subItem_id = $subscription['items']['data'][0]['id'] ?? null)) {
                    return response()->json([
                        'status' => 'Internal server error',
                        'message' => $error_message,
                    ], 500);
                }
                $subItem = [
                    'id' => $subItem_id,
                    'price' => $price_id,
                ];
            }
            $paymentMethod_id = null;
            if ($subscription['default_payment_method'] != $paymentMethod['id']) {
                $paymentMethod_id = $paymentMethod['id'];
            }
            $subscription = $stripe->resumeSubscription($subscription['id'], $subItem, $paymentMethod_id);
            $start = false;
        } else {
            $subscription = $stripe->createSubscription($customer_id, [
                'price' => $price_id,
                'metadata' => [
                    'membership' => $membership['id'],
                    'offer' => $offer['referral_id'] ?? null,
                ]
            ]);
            $start = true;
        }
        if (empty($subscription['id'])) {
            return response()->json([
                'status' => 'Internal server error',
                'message' => $error_message,
            ], 500);
        }
        /* Subscription Manage End */

        if ($start) {
            $client_secret = $subscription['latest_invoice']['payment_intent']['client_secret'];
            return response()->json([
                'client_secret' => $client_secret,
            ]);
        }
        $user['subscription_active'] = true;
        $user->save();
        return response()->json([
            'renew_at' => $subscription['current_period_end'] * 1000
        ]);
    }

    public function upgrade(Request $request) {
        $user = auth()->user();
        $stripe = new StripeMerchant();
        if (($membership = Membership::find($request['plan']))
            && ($paymentIntent = $stripe->retrievePaymentIntent($request['paymentIntent']))
            && (!empty($paymentIntent['id']))
            && ($subscription_id = $paymentIntent['invoice']['subscription'] ?? null)
            && ($user['subscription_id'] || $subscription_id != $user['subscription_id'])
            && ($end_at = $paymentIntent['invoice']['lines']['data'][0]['period']['end'] ?? 0)
            && ($end_at >= time())
        ) {
            $amount = $paymentIntent['amount'] ?? null;
            if ($amount) $amount /= 100;
            $user['membership_id'] = $membership['id'];
            $user['membership_expired_at'] = $end_at * 1000;
            $user['subscription_id'] = $subscription_id;
            $user['subscription_price'] = $amount;
            $user['subscription_active'] = true;
            $user['referral_id'] = null;
            if ($user['trial_start']) {
                $user['trial_start'] = null;
            }
            $user->save();
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function cancelSubscription() {
        $user = User::with(['membership'])->find(auth()->id());
        $subscription = subscriptionDetails($user);
        if (!$subscription || empty($subscription['expires_on'])) {
            return response()->json([
                'status' => 'Forbidden'
            ], 403);
        }
        $stripe = new StripeMerchant();
        $subscription = $stripe->stopSubscription($user['subscription_id']);
        if (empty($subscription['id'])) {
            return response()->json([
                'status' => $subscription['status'] ?? 'Stripe Error',
                'message' => $subscription['message'] ?? 'We cannot process your request at the moment.',
            ], 422);
        }
        $user['subscription_active'] = false;
        $user->save();
        return response()->json(null, 204);
    }

    public function pendingPayment() {
        $user = User::with(['membership'])->find(auth()->id());
        $client_secret = $card = null;
        if ($user['last_payment_intent']) {
            if (!($subscription = subscriptionDetails($user)) || !$subscription['active']) {
                $stripe = new StripeMerchant();
                $paymentIntent = $stripe->retrievePaymentIntent($user['last_payment_intent']);
                if (!empty($paymentIntent['id'])
                    && !empty($paymentIntent['status'])
                    && !in_array($paymentIntent['status'], ['processing', 'canceled', 'succeeded'])
                    && !empty($paymentIntent['client_secret'])
                ) {
                    $client_secret = $paymentIntent['client_secret'];
                    $amount = $paymentIntent['amount'] ?? 0;
                    if ($amount) $amount /= 100;
                    if (!empty($paymentIntent['payment_method'])
                        && in_array($paymentIntent['status'], ['requires_confirmation', 'requires_action'])
                    ) {
                        $paymentMethod = $stripe->retrievePaymentMethod($paymentIntent['payment_method']);
                        if (!empty($paymentMethod['id']) && !empty($paymentMethod['card'])) {
                            $brand_icon = 'unknown.png';
                            switch ($brand = strtolower($paymentMethod['card']['brand'])) {
                                case 'amex':case 'diners':case 'discover':
                                case 'jcb':case 'mastercard':case 'unionpay':
                                case 'visa':
                                    $brand_icon = $brand.'.svg';
                                    break;
                            }
                            $card = [
                                'id' => $paymentMethod['id'],
                                'brand' => $brand,
                                'brand_icon' => assetURL('images/cards/'.$brand_icon),
                                'last4' => $paymentMethod['card']['last4'],
                            ];
                        }
                    }
                }
            }
            if (!$client_secret) {
                $user['last_payment_intent'] = null;
                $user->save();
            }
        }
        return response()->json([
            'client_secret' => $client_secret,
            'amount' => $amount ?? 0,
            'card' => $card,
            'stripeKey' => config('stripe.public_key'),
        ]);
    }

    public function cancelPendingPayment() {
        $user = auth()->user();
        if ($user['last_payment_intent']) {
            $stripe = new StripeMerchant();
            $stripe->cancelPaymentIntent($user['last_payment_intent']);
            $user['last_payment_intent'] = null;
            $user->save();
        }
        return response()->json(null, 204);
    }

    public function webhook(Request $request) {
        $webhookSecret = config('stripe.webhook_secret');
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
        if (empty($event['data']['object'])) {
            return response()->json([
                'error' => 'Bad Request',
            ], 400);
        }
        $stripe = new StripeMerchant();
        $object = $event['data']['object'];
        switch ($event['type']) {
            case 'invoice.paid':
                if (!($customer_id = $object['customer'] ?? null)
                    || !($user = User::withTrashed()->where('customer_id', $customer_id)->first())
                    || !($subscription_id = $object['subscription'] ?? null)
                    || !($subscription = $stripe->retrieveSubscription($subscription_id))
                    || empty($subscription['id'])
                ) {
                    return response()->json([
                        'error' => 'Bad Request',
                    ], 400);
                }
                $membership_id = $subscription['metadata']['membership'] ?? null;
                $offer_id = $subscription['metadata']['offer'] ?? null;
                $started_at = ($object['lines']['data'][0]['period']['start'] ?? time()) * 1000;
                $end_at = ($object['lines']['data'][0]['period']['end'] ?? time()) * 1000;
                $amount = $object['amount_paid'] ?? null;
                if ($amount) $amount /= 100;
                if ($user['membership_expired_at'] <= $end_at) {
                    $user['membership_id'] = $membership_id;
                    $user['membership_expired_at'] = $end_at;
                    $user['subscription_id'] = $subscription_id;
                    $user['subscription_price'] = $amount;
                    $user['subscription_active'] = true;
                    $user['last_payment_intent'] = null;
                    if ($user['trial_start']) {
                        $user['trial_start'] = null;
                    }
                    $user->save();
                }
                if ($offer_id
                    && ($referral = Referral::find($offer_id))
                    && $referral['type'] == 'referral'
                    && $user->transactions()->where('offer_id', $referral['id'])->doesntExist()
                ) {
                    $referral_credit = Setting::getSetting('referral_credit');
                    $profile = Profile::where('user_id', $referral['user_id'])->firstOrNew();
                    $profile['referral_balance'] = $profile['referral_balance'] + $referral_credit;
                    $profile->save();
                }
                if (!empty($subscription['default_payment_method'])
                    && ($paymentMethod = $stripe->retrievePaymentMethod($subscription['default_payment_method']))
                    && !($paymentMethod_id = $paymentMethod['id'] ?? null)
                    && !empty($paymentMethod['card'])
                    && ($paymentMethod = $paymentMethod['card'])
                ) {
                    $brand = strtolower($paymentMethod['brand']);
                    $brand_icon = 'unknown.png';
                    if (in_array($brand, ['amex', 'diners', 'discover', 'jcb', 'mastercard', 'unionpay', 'visa'])) {
                        $brand_icon = $brand . '.svg';
                    }
                    SavedCard::updateOrCreate([
                        'user_id' => $user['id']
                    ], [
                        'paymentMethod_id' => $paymentMethod_id,
                        'brand' => $brand,
                        'brand_icon' => $brand_icon,
                        'last4' => $paymentMethod['last4'],
                    ]);
                }
                $type = $object['billing_reason'] == 'subscription_create' ? 'start' : 'recurring';
                Transaction::create([
                    'user_id' => $user['id'],
                    'customer_id' => $customer_id,
                    'subscription_id' => $subscription_id,
                    'invoice_id' => $object['id'],
                    'invoice_url' => $object['hosted_invoice_url'],
                    'invoice_number' => $object['number'],
                    'membership_id' => $membership_id,
                    'offer_id' => $offer_id,
                    'amount' => $amount,
                    'period' => $object['lines']['data'][0]['plan']['interval_count'],
                    'unit' => $object['lines']['data'][0]['plan']['interval'],
                    'started_at' => $started_at,
                    'end_at' => $end_at,
                    'type' => $type,
                ]);
                break;
            case 'invoice.payment_failed':
            case 'invoice.payment_action_required':
                if (empty($object['billing_reason'])
                    || $object['billing_reason'] == 'subscription_create'
                    || !($customer_id = $object['customer'] ?? null)
                    || !($user = User::withTrashed()->where('customer_id', $customer_id)->first())
                    || !($paymentIntent_id = $object['payment_intent'] ?? null)
                    || !($paymentIntent = $stripe->retrievePaymentIntent($paymentIntent_id))
                    || !($paymentIntent_id = $paymentIntent['id'] ?? null)
                    || !($paymentMethod_id = $paymentIntent['payment_method'] ?? null)
                    || !(($paymentMethod = $stripe->retrievePaymentMethod($paymentMethod_id)))
                    || empty($paymentMethod['card']['last4'])
                ) {
                    return response()->json([
                        'error' => 'Bad Request',
                    ], 400);
                }
                try {
                    $user['last_payment_intent'] = $paymentIntent_id;
                    $user->save();

                    $user->notify(new PaymentFailed([
                        'type' => $event['type'],
                        'last4' => $paymentMethod['card']['last4'],
                    ]));
                } catch (\Exception $exception) {
                }
                break;
            case 'customer.subscription.deleted':
                if (!($customer_id = $object['customer'] ?? null)
                    || !($subscription_id = $object['id'] ?? null)
                ) {
                    return response()->json([
                        'error' => 'Bad Request',
                    ], 400);
                }
                if (($user = User::withTrashed()->where('customer_id', $customer_id)->first())
                    && $subscription_id == $user['subscription_id']
                ) {
                    $amount = $object['plan']['amount_decimal'] ?? null;
                    if ($amount) $amount /= 100;
                    $started_at = $object['current_period_start'] ?? null;
                    $end_at = $object['current_period_end'] ?? null;
                    Transaction::create([
                        'user_id' => $user['id'],
                        'customer_id' => $customer_id,
                        'subscription_id' => $user['subscription_id'],
                        'invoice_id' => null,
                        'invoice_url' => null,
                        'invoice_number' => null,
                        'membership_id' => $object['metadata']['membership'] ?? null,
                        'offer_id' => $object['metadata']['offer'] ?? null,
                        'amount' => $amount ?? ($user['subscription_price'] ?? null),
                        'period' => $object['plan']['interval_count'] ?? null,
                        'unit' => $object['plan']['interval'] ?? null,
                        'started_at' => $started_at ? $started_at * 1000 : null,
                        'end_at' => $end_at ? $end_at * 1000 : null,
                        'type' => 'cancel',
                    ]);

                    $user['membership_id'] = $user['membership_expired_at'] =
                    $user['subscription_id'] = $user['subscription_price'] =
                    $user['subscription_active'] = null;
                    $user->save();
                }
                break;
            default:
        }
        return response()->json([
            'status' => 'OK',
        ]);
    }
}
