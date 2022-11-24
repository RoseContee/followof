<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Faq::create([
            'question' => 'Are there any limits on how many people I can follow?',
            'answer' => '',
            'order' => 0
        ]);
        Faq::create([
            'question' => 'Does this tool find ALL my expire fans?',
            'answer' => '',
            'order' => 0
        ]);
        Faq::create([
            'question' => 'Does it take any money from my Onlyfans account?',
            'answer' => '',
            'order' => 0
        ]);
        Faq::create([
            'question' => 'How long does it take?',
            'answer' => '',
            'order' => 0
        ]);
        Faq::create([
            'question' => 'Will this work on my phone (iOS / Android)?',
            'answer' => '',
            'order' => 0
        ]);
        Faq::create([
            'question' => 'Is there a support?',
            'answer' => '',
            'order' => 0
        ]);
        Faq::create([
            'question' => 'I have 2 or more accounts, will this work for all of them?',
            'answer' => '',
            'order' => 0
        ]);
    }
}
