<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AnnouncementsController extends Controller
{
    public function index() {
        $announcements = Announcement::get();
        return response()->json($announcements);
    }

    public function store(Request $request) {
        $rule = [
            'add_title' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $announcement = Announcement::create([
            'title' => $request['add_title'],
            'description' => $request['description'],
            'allow_close' => !empty($request['allow_close']),
        ]);
        return response()->json($announcement);
    }

    public function update(Request $request, $id) {
        $announcement = Announcement::find($id);
        if (!$announcement) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $rule = [
            'edit_title' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages(),
            ], 400);
        }
        $announcement['title'] = $request['edit_title'];
        $announcement['description'] = $request['description'];
        $announcement['allow_close'] = !empty($request['allow_close']);
        $announcement->save();
        return response()->json($announcement);
    }

    public function destroy($id) {
        Announcement::where('id', $id)->delete();
        return response()->json(null, 204);
    }

    public function updateAnnouncement($id) {
        $announcement = Announcement::find($id);
        if (!$announcement) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        if (!$announcement['default']) {
            Announcement::where('default', 1)->update(['default' => false]);
        }
        $announcement['default'] = empty($announcement['default']);
        $announcement->save();
        return response()->json($announcement);
    }
}
