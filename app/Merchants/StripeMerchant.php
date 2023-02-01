<?php

namespace App\Merchants;

use Stripe;

class StripeMerchant
{
    protected $stripe;

    public function __construct() {
        $this->stripe = new Stripe\StripeClient(config('stripe.secret_key'));
    }

    public function createProduct($membership) {
        try {
            $product = $this->stripe->products->create([
                'name' => 'Unlimited Membership Monthly Access',
                'description' => 'Unlimited Membership Monthly Access',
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

    public function updateProduct($product_id, $membership) {
        try {
            $product = $this->stripe->products->update(
                $product_id,
                [
                    'name' => 'Unlimited Membership Monthly Access',
                    'description' => 'Unlimited Membership Monthly Access',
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

    public function updateProductPrice($product_id, $price) {
        try {
            $price = $this->stripe->prices->create([
                'unit_amount_decimal' => $price['price'] * 100,
                'currency' => 'USD',
                'recurring' => [
                    'interval_count' => $price['period'],
                    'interval' => $price['unit'],
                ],
                'product' => $product_id,
            ]);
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

    public function createPrice($offer) {
        try {
            $price = $this->stripe->prices->create([
                'unit_amount_decimal' => $offer['price'] * 100,
                'currency' => 'USD',
                'recurring' => [
                    'interval_count' => $offer['period'],
                    'interval' => $offer['unit'],
                ],
                'product' => $offer['product_id'],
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

    public function retrieveToken($token_id) {
        try {
            $token = $this->stripe->tokens->retrieve($token_id);
        } catch (\Exception $exception) {
            $token = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $token;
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

    public function attachPaymentMethodToCustomer($paymentMethod_id, $customer_id) {
        try {
            $paymentMethod = $this->stripe->paymentMethods->attach(
                $paymentMethod_id,
                ['customer' => $customer_id]
            );
        } catch (\Exception $exception) {
            $paymentMethod = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $paymentMethod;
    }

    public function retrievePaymentIntent($payment_intent_id) {
        try {
            $payment_intent = $this->stripe->paymentIntents->retrieve($payment_intent_id);
        } catch (\Exception $exception) {
            $payment_intent = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $payment_intent;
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

    public function setCustomerDefaultPaymentMethod($customer_id, $paymentMethod_id) {
        try {
            $customer = $this->stripe->customers->update(
                $customer_id,
                [
                    'invoice_settings' => [
                        'default_payment_method' => $paymentMethod_id,
                    ],
                ]
            );
        } catch (\Exception $exception) {
            $customer = [
                'status' => 'Stripe Error',
                'message' => $exception->getMessage(),
            ];
        }
        return $customer;
    }

    public function updateSubscriptionItemPrice($subscriptionItem_id, $price_id, $metadata = []) {
        try {
            $subscription = $this->stripe->subscriptionItems->update(
                $subscriptionItem_id,
                [
                    'price' => $price_id,
                    'metadata' => $metadata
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

    public function createSubscription($customer_id, $price_id, $metadata = []) {
        try {
            $subscription = $this->stripe->subscriptions->create([
                'customer' => $customer_id,
                'items' => [
                    ['price' => $price_id],
                ],
                'metadata' => $metadata,
                'payment_behavior' => 'error_if_incomplete',
                'proration_behavior' => 'none'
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

    public function resumeSubscription($subscription_id) {
        try {
            $subscription = $this->stripe->subscriptions->update(
                $subscription_id,
                [
                    'cancel_at_period_end' => false,
                    'payment_behavior' => 'error_if_incomplete',
                    'proration_behavior' => 'none',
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

    public function stopSubscription($subscription_id) {
        try {
            $subscription = $this->stripe->subscriptions->update(
                $subscription_id,
                [
                    'cancel_at_period_end' => true,
                    'payment_behavior' => 'error_if_incomplete',
                    'proration_behavior' => 'none',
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

    public function cancelSubscription($subscription_id) {
        try {
            $subscription = $this->stripe->subscriptions->cancel($subscription_id);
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
                    'customer.subscription.updated',
                    'invoice.created',
                    'invoice.paid',
                    'invoice.payment_action_required',
                    'invoice.payment_failed',
                    'invoice.updated',
                    'invoice.finalized',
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
