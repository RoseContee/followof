<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FAQController extends Controller
{
    public function index() {
        $faqs = Faq::orderBy('order')->get();
        return response()->json($faqs);
    }

    public function store(Request $request) {
        $rule = [
            'type' => ['required', 'in:home,dashboard,tip'],
            'question' => ['required'],
            'answer' => ['required'],
            'order' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $faq = Faq::create([
            'type' => $request['type'],
            'question' => $request['question'],
            'answer' => $request['answer'],
            'order' => $request['order'],
        ]);
        return response()->json($faq);
    }

    public function update(Request $request, $id) {
        $faq = Faq::find($id);
        if (!$faq) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $rule = [
            'question' => ['required'],
            'answer' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $faq['question'] = $request['question'];
        $faq['answer'] = $request['answer'];
        $faq->save();
        return response()->json($faq);
    }

    public function destroy($id) {
        Faq::where('id', $id)->delete();
        return response()->json(null, 204);
    }

    public function saveOrder(Request $request) {
        $rule = [
            '*' => ['array'],
            '*.id' => ['required'],
            '*.order' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        Faq::upsert($request->all(), ['id'], ['order']);
        return response()->json(null, 204);
    }
}
