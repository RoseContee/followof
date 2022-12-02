<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Stripe;

class TestController extends Controller
{
    protected $stripe_secret_key;
    protected $product_id;
    protected $price_id;
    protected $stripe;

    public function __construct() {
        $this->stripe_secret_key = config('stripe.secret_key');
        $this->stripe = new Stripe\StripeClient($this->stripe_secret_key);

        $this->product_id = 'prod_MswORT8Ks5pVGR';
        $this->price_id = 'price_1M9BEaLNcKZPhLfCfwo13gJE';
    }

    //List Price
    public function listPrice() {
        return $this->stripe->prices->all(['limit' => 3]);
    }

    //Retrieve Price
    public function test() {
        $price = $this->stripe->prices->create([
            'unit_amount_decimal' => 0,
            'currency' => 'USD',
            'recurring' => [
                'interval_count' => 1,
                'interval' => 'month',
            ],
            'product' => 'prod_Mti9uacKzLRcQi',
        ]);
        return $price;
    }

    //Retrieve Price
    public function retrievePrice() {
        $price = $this->stripe->prices->retrieve(
            $this->price_id,
            []
        );
        return $price;
    }




    //List Product
    public function listProduct() {
        $products = $this->stripe->products->all(['limit' => 3]);
        return $products;
    }

    //Update Product Price
    public function updateProductPrice() {
        $price = $this->stripe->prices->create([
            'unit_amount' => 19900,
            'currency' => 'usd',
            'recurring' => [
                'interval' => 'month',
                'interval_count' => 1
            ],
            'product' => $this->product_id,
        ]);
        $this->stripe->products->update(
            $this->product_id,
            ['default_price' => $price['id']]
        );
        return $this->retrieveProduct();
    }

    //Retrieve Product
    public function retrieveProduct() {
        $product = $this->stripe->products->retrieve(
            $this->product_id,
            []
        );
        return $product;
    }

    //Delete Product
    public function deleteProduct() {
        $result = $this->stripe->products->delete(
            $this->product_id,
            []
        );
        return $result;
    }

    //Create Product
    public function createProduct() {
        $product = $this->stripe->products->create([
            'name' => 'Unlimited Membership Access',
            'description' => 'Unlimited expired follows',
            'default_price_data' => [
                'currency' => 'USD',
                'unit_amount' => 19900,
                'recurring' => [
                    'interval' => 'month', //day, week, month or year
                    'interval_count' => 1, //Maximum of one year interval allowed (1 year, 12 months, or 52 weeks).
                ]
            ]
        ]);
        return $product;
    }
}
