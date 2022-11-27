<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Membership;
use Illuminate\Http\Request;

class UpgradeController extends Controller
{
    public function index() {
        $user = auth()->user();
        $memberships = Membership::active()->orderBy('order')->get();
        $plans = [];
        foreach ($memberships as $plan) {
            $plans[] = [
                'id' => $plan['id'],
                'name' => $plan['name'],
                'description' => $plan['description'],
                'original_price' => floatval($plan['original_price']),
                'price' => floatval($plan['price']),
                'period' => $plan['period'],
                'unit' => $plan['unit'],
                'default' => $plan['default'],
            ];
        }
        $saved_cards = $user['saved_cards'];
        $cards = [];
        foreach ($saved_cards as $saved_card) {
            $cards[] = [
                'stripe_id' => $saved_card['stripe_id'],
                'band' => $saved_card['brand'],
                'brand_icon' => $saved_card['brand_icon'],
                'last4' => $saved_card['last4'],
            ];
        }
        $profile = $user->profile()->firstOrCreate();
        $ref_username = null;
        if ($ref_user = $user['ref_user']) {
            if (!empty($ref_user['profile']['username'])) $ref_username = $ref_user['profile']['username'];
            else $ref_username = protectEmail($ref_user['email']);
        }
        return response()->json([
            'ref_by' => $ref_username,
            'name' => $profile['name'],
            'plans' => $plans,
            'cards' => $cards,
        ]);
    }

    public function removeCard(Request $request) {
        auth()->user()->saved_cards()->where('stripe_id', $request['stripe_id'])->delete();
        return response()->json(null, 204);
    }
}
