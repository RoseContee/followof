<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    public function faqs() {
        $faqs = Faq::orderBy('order')->select(['id', 'question', 'answer'])->get();
        return response()->json($faqs);
    }
}
