<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Setting::upsert([[
            'key' => 'site_name',
            'value' => 'FollowOF',
        ], [
            'key' => 'favicon',
            'value' => 'favicon.ico',
        ], [
            'key' => 'contact_email',
            'value' => 'contact@followof.com',
        ], [
            'key' => 'feedback_email',
            'value' => 'feedback@followof.com',
        ], [
            'key' => 'chrome_store',
            'value' => 'https://chrome.google.com/webstore/detail/followof-onlyfans-fan-fol/fphmoancknichloikkanedjfmenedgdp',
        ], [
            'key' => 'signinfo_link',
            'value' => 'https://ofautofollower.com/pilot/onlyfans/signinfo.json',
        ], [
            'key' => 'referral_discount',
            'value' => 50, // % percent
        ], [
            'key' => 'referral_credit',
            'value' => 50, // USD
        ], [
            'key' => 'free_period', // Free trial period. if null, will not expire.
            'value' => null, // days
        ], [
            'key' => 'free_follow_limit', // Auto followers number in free trial
            'value' => 25,
        ], [
            'key' => 'fetch_limit', // Fetch users limit in one api call. For example: /subscriptions/subscribers?limit=10&offset=0&sort=desc&field=last_activity&type=all
            'value' => 10,
        ], [
            'key' => 'scan_intervals', // Intervals to scan fans
            'value' => '1 hours,6 hours,12 hours,1 days,2 days,3 days,1 weeks,2 weeks,3 weeks,1 months,2 months,3 months',
        ], [
            'key' => 'follow_min_interval', // Interval to follow one user
            'value' => 30000, // milliseconds
        ], [
            'key' => 'follow_max_interval',
            'value' => 90000, // milliseconds
        ]], ['key']);
    }
}
