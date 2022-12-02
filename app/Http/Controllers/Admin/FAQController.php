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
            'type' => ['required', 'in:home,dashboard,tip']
        ];
        if ($request['type'] != 'tip') {
            $rule['question'] = ['required'];
            $rule['answer'] = ['required'];
            $rule['order'] = ['required'];
        } else {
            $rule['description'] = ['required'];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        if ($request['type'] != 'tip') {
            $faq = Faq::create([
                'type' => $request['type'],
                'question' => $request['question'],
                'answer' => $request['answer'],
                'order' => $request['order'],
            ]);
        } else {
            $faq = Faq::updateOrCreate([
                'type' => $request['type'],
            ], [
                'answer' => $request['description'],
            ]);
        }
        return response()->json($faq);
    }

    public function update(Request $request, $id) {
        $faq = Faq::find($id);
        if (!$faq) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        if ($faq['type'] != 'tip') {
            $rule = [
                'question' => ['required'],
                'answer' => ['required'],
            ];
        } else {
            $rule = [
                'description' => ['required'],
            ];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        if ($faq['type'] != 'tip') {
            $faq['question'] = $request['question'];
            $faq['answer'] = $request['answer'];
        } else {
            $faq['answer'] = $request['description'];
        }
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
