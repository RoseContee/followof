<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Sub;
use Illuminate\Http\Request;

class SubsController extends Controller
{
    public function index() {
        $subs = Sub::with(['onlyfans'])->get();
        $data = [];
        foreach ($subs as $sub) {
            $data[] = [
                'owner' => $sub['onlyfans']['username'] ?? null,
                'avatar' => $sub['avatar'],
                'name' => $sub['name'],
                'username' => $sub['username'],
                'active' => !empty($sub['active']) ? 'Active' : 'Expired',
                'subscribed_at' => $sub['subscribed_at'],
                'expired_at' => $sub['expired_at'],
                'duration' => $sub['duration'],
                'money_spent' => $sub['money_spent'],
                'status' => ucfirst($sub['status']),
                'last_seen' => $sub['last_seen'],
            ];
        }
        return response()->json($data);
    }
}
