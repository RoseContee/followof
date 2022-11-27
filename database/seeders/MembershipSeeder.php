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
            'description' => 'Unlimited expired follows',
            'price' => 199,
            'period' => 1,
            'unit' => 'month',
            'follow_limit' => null,
            'order' => 0,
            'default' => 1,
        ]], ['name']);
    }
}
