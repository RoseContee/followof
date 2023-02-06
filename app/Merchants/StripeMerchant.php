<?php

namespace App\Merchants;

use Stripe;

class StripeMerchant
{
    protected $stripe;

    public function __construct() {
        $this->stripe = new Stripe\StripeClient(config('stripe.secret_key'));
    }

    public function createCustomer($user) {
        try {
            $customer = $this->stripe->customers->create($user);
        } catch (\Exception $exception) {
            $customer = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $customer;
    }

    public function retrieveCustomer($customer_id) {
        try {
            $customer = $this->stripe->customers->retrieve($customer_id);
        } catch (\Exception $exception) {
            $customer = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $customer;
    }

    public function updateCustomer($customer_id, $params = []) {
        try {
            $customer = $this->stripe->customers->update($customer_id, $params);
        } catch (\Exception $exception) {
            $customer = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $customer;
    }

    public function createProduct($membership) {
        try {
            $product = $this->stripe->products->create([
                'name' => 'Unlimited Membership Monthly Access',
                'description' => "Follow unlimited users\n
                                  Advice and Tips from 0.02% Creators\n
                                  Premium Support\n
                                  Cancel anytime with one click\n
                                  🎁 Bonus - Timewaster inbox helper included!",
                'default_price_data' => [
                    'currency' => 'USD',
                    'unit_amount_decimal' => $membership['price'] * 100,
                    'recurring' => [
                        'interval_count' => $membership['period'],
                        'interval' => $membership['unit'],
                    ]
                ]
            ]);
        } catch (\Exception $exception) {
            $product = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $product;
    }

    public function updateProductPrice($product_id, $price) {
        try {
            $price = $this->createPrice($product_id, $price);
            $product = $this->stripe->products->update(
                $product_id,
                [
                    'default_price' => $price['id'],
                ]
            );
        } catch (\Exception $exception) {
            $product = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $product;
    }

    public function retrieveProduct($product_id) {
        try {
            $product = $this->stripe->products->retrieve($product_id);
        } catch (\Exception $exception) {
            $product = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $product;
    }

    public function createPrice($product_id, $offer) {
        try {
            $price = $this->stripe->prices->create([
                'unit_amount_decimal' => $offer['price'] * 100,
                'currency' => 'USD',
                'recurring' => [
                    'interval_count' => $offer['period'],
                    'interval' => $offer['unit'],
                ],
                'product' => $product_id,
            ]);
        } catch (\Exception $exception) {
            $price = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $price;
    }

    public function retrievePrice($price_id) {
        try {
            $price = $this->stripe->prices->retrieve($price_id);
        } catch (\Exception $exception) {
            $price = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $price;
    }

    public function retrievePaymentIntent($payment_intent_id) {
        try {
            $payment_intent = $this->stripe->paymentIntents->retrieve($payment_intent_id, [
                'expand' => ['invoice']
            ]);
        } catch (\Exception $exception) {
            $payment_intent = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $payment_intent;
    }

    public function cancelPaymentIntent($payment_intent_id) {
        try {
            $payment_intent = $this->stripe->paymentIntents->cancel($payment_intent_id, [
                'cancellation_reason' => 'requested_by_customer',
            ]);
        } catch (\Exception $exception) {
            $payment_intent = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $payment_intent;
    }

    public function retrievePaymentMethod($paymentMethod_id) {
        try {
            $paymentMethod = $this->stripe->paymentMethods->retrieve($paymentMethod_id);
        } catch (\Exception $exception) {
            $paymentMethod = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $paymentMethod;
    }

    public function attachPaymentMethodToCustomer($paymentMethod_id, $customer) {
        try {
            $paymentMethod = $this->stripe->paymentMethods->attach($paymentMethod_id, [
                'customer' => $customer,
            ]);
        } catch (\Exception $exception) {
            $paymentMethod = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $paymentMethod;
    }

    public function createSubscription($customer_id, $params) {
        try {
            $subscription = $this->stripe->subscriptions->create([
                'customer' => $customer_id,
                'items' => [
                    ['price' => $params['price']],
                ],
                'metadata' => $params['metadata'],
                'payment_behavior' => 'default_incomplete',
                'payment_settings' => [
                    'save_default_payment_method' => 'on_subscription',
                ],
                'proration_behavior' => 'none',
                'expand' => [
                    'latest_invoice.payment_intent'
                ],
            ]);
        } catch (\Exception $exception) {
            $subscription = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $subscription;
    }

    public function retrieveSubscription($subscription_id) {
        try {
            $subscription = $this->stripe->subscriptions->retrieve($subscription_id);
        } catch (\Exception $exception) {
            $subscription = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $subscription;
    }

    public function stopSubscription($subscription_id) {
        try {
            $subscription = $this->stripe->subscriptions->update(
                $subscription_id,
                [
                    'cancel_at_period_end' => true,
                ]
            );
        } catch (\Exception $exception) {
            $subscription = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $subscription;
    }

    public function resumeSubscription($subscription_id, $item, $paymentMethod) {
        try {
            $params = [
                'cancel_at_period_end' => false,
            ];
            if ($item) $params['items'] = [$item];
            if ($paymentMethod) $params['default_payment_method'] = $paymentMethod;
            $subscription = $this->stripe->subscriptions->update($subscription_id, $params);
        } catch (\Exception $exception) {
            $subscription = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $subscription;
    }

    public function updateSubscriptionPaymentMethod($subscription_id, $payment_method) {
        try {
            $subscription = $this->stripe->subscriptions->update(
                $subscription_id,
                [
                    'default_payment_method' => $payment_method
                ]
            );
        } catch (\Exception $exception) {
            $subscription = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $subscription;
    }

    public function createWebhook($url) {
        try {
            $webhook = $this->stripe->webhookEndpoints->create([
                'url' => $url,
                'enabled_events' => [
                    'customer.subscription.deleted',
                    //'customer.subscription.updated',
                    //'invoice.created',
                    'invoice.paid',
                    'invoice.payment_action_required',
                    'invoice.payment_failed',
                    //'invoice.updated',
                    //'invoice.finalized',
                ],
            ]);
        } catch (\Exception $exception) {
            $webhook = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $webhook;
    }

    public function listAllWebhook($starting_after = null) {
        try {
            $params = ['limit' => 100];
            if ($starting_after) {
                $params['starting_after'] = $starting_after;
            }
            $webhooks = $this->stripe->webhookEndpoints->all($params);
        } catch (\Exception $exception) {
            $webhooks = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $webhooks;
    }
}
