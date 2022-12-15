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
            $status = ucfirst($sub['status']);
            if (!$sub['allowed']) $status = 'Skipped - Force';
            else if ($status == 'Skipped') $status = 'Skipped - Premium';
            $data[] = [
                'owner'         => $sub['onlyfans']['username'] ?? null,
                'avatar'        => $sub['avatar'],
                'name'          => $sub['name'],
                'username'      => $sub['username'],
                'active'        => !empty($sub['active']) ? 'Active' : 'Expired',
                'rebill'        => $sub['rebill'],
                'subscribe_at'  => $sub['subscribe_at'],
                'expired_at'    => $sub['expired_at'],
                'duration'      => $sub['duration'],
                'totalSumm'     => $sub['totalSumm'],
                'subscribesSumm'=> $sub['subscribesSumm'],
                'postsSumm'     => $sub['postsSumm'],
                'messagesSumm'  => $sub['messagesSumm'],
                'streamsSumm'   => $sub['streamsSumm'],
                'tipsSumm'      => $sub['tipsSumm'],
                'status'        => $status,
                'last_seen'     => $sub['last_seen'],
            ];
        }
        return response()->json($data);
    }
}
