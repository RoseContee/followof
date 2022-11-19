<?php

namespace Database\Seeders;

use App\Models\Membership;
use Illuminate\Database\Seeder;

class MembershipSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Membership::upsert([[
            'name' => 'Unlimited Membership Access',
            'description' => null,
            'origin_price' => 199,
            'price' => 199,
            'period' => 1,
            'unit' => 'month',
            'follow_limit' => null,
        ]], ['name']);
    }
}
