<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UsersController extends Controller
{
    public function index(Request $request) {
        $users = User::with([
            'profile', 'profile.onlyfans', 'membership', 'signupRefer',
        ])->withTrashed()->orderBy('created_at', 'desc')->get();
        $data = [];
        foreach ($users as $user) {
            $data[] = [
                'avatar' => $user['profile']['onlyfans']['avatar'] ?? null,
                'name' => $user['profile']['username'] ?? null,
                'status' => $user['deleted_at'] ? 'Deleted' : 'Active',
                'email' => $user['email'],
                'created_at' => $user['created_at'] ? (strtotime($user['created_at']) * 1000) : null,
                'country' => $user['profile']['country'],
                'extension_installed' => !empty($user['profile']['onlyfans']) ? 'Yes' : 'No',
                'upgraded' => !empty(subscriptionDetails($user)) ? 'Yes' : 'No',
                'active_fans' => $user['profile']['onlyfans']['active'] ?? '-',
                'expired_fans' => $user['profile']['onlyfans']['expired'] ?? '-',
                'lifetime_income' => $user['profile']['onlyfans']['pending_balance'] ?? '-',
                'referral_balance' => $user['profile']['referral_balance'] ?? 0,
                'percent' => '',
                'referred' => $user['signupRefer']['email'] ?? null,
            ];
        }
        return response()->json($data);
    }
}
