<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class UsersController extends Controller
{
    public function index(Request $request) {
        $users = User::with([
            'profile', 'profile.onlyfans', 'membership', 'signupRefer',
        ])->withTrashed()->orderBy('created_at', 'desc')->get();
        $data = [];
        foreach ($users as $user) {
            $subscription = subscriptionDetails($user);
            $data[] = [
                'id'                    => $user['id'],
                'avatar'                => $user['profile']['onlyfans']['avatar'] ?? null,
                'name'                  => $user['profile']['username'] ?? null,
                'status'                => $user['deleted_at'] ? 'Deleted' : 'Active',
                'email'                 => $user['email'],
                'created_at'            => $user['created_at'] ? (strtotime($user['created_at']) * 1000) : null,
                'country'               => $user['profile']['country'],
                'extension_installed'   => !empty($user['profile']['onlyfans']) ? 'Yes' : 'No',
                'upgraded'              => $subscription ? ($subscription['price'] ? 'Yes' : 'Yes - Admin') : 'No',
                'total_fans'            => $user['profile']['onlyfans']['all'] ?? '-',
                'active_fans'           => $user['profile']['onlyfans']['active'] ?? '-',
                'expired_fans'          => $user['profile']['onlyfans']['expired'] ?? '-',
                'lifetime_income'       => $user['profile']['onlyfans']['lifetime_balance'] ?? '-',
                'pending_balance'       => $user['profile']['onlyfans']['pending_balance'] ?? '-',
                'referral_balance'      => $user['profile']['referral_balance'] ?? 0,
                'percent'               => $user['profile']['onlyfans']['performerTop'] ?? '-',
                'referred'              => $user['signupRefer']['email'] ?? null,
            ];
        }
        return response()->json($data);
    }

    public function show($id) {
        $user = User::with([
            'profile', 'profile.onlyfans', 'membership'
        ])->withTrashed()->find($id);
        if (!$user) {
            return response()->json([
                'status' => 'Not found'
            ], 404);
        }
        $payout_stats = null;
        try {
            $payout_stats = json_decode($user['profile']['onlyfans']['payout_stats'] ?? null, true);
        } catch (\Exception $exception) {
        }
        $subscription = subscriptionDetails($user);
        return response()->json([
            'user' => [
                'status' => $user['active'],
                'upgraded' => $subscription ? 1 : 0,
                'subscription' => !empty($subscription['price']),
                'email' => $user['email'],
                'name' => $user['profile']['username'] ?? null,
                'earning' => [
                    'payout_stats' => $payout_stats,
                    'lifetime_balance' => $user['profile']['onlyfans']['lifetime_balance'] ?? '-',
                    'pending_balance' => $user['profile']['onlyfans']['pending_balance'] ?? '-',
                ],
            ],
        ]);
    }

    public function update(Request $request, $id) {
        $user = User::withTrashed()->find($id);
        if (!$user) {
            return response()->json([
                'status' => 'Not found'
            ], 404);
        }
        if ($request['email']) {
            $rule = [
                'email' => ['email', Rule::unique('users')->ignore($user['id'])],
            ];
        } else {
            $rule = [
                'password' => ['required', 'min:6', 'confirmed'],
            ];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if ($request['email']) {
            $user['email'] = $request['email'];
        } else {
            $user['password'] = bcrypt($request['password']);
        }
        $user->save();
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function updateSetting(Request $request, $id) {
        $user = User::with(['membership'])->withTrashed()->find($id);
        if (!$user) {
            return response()->json([
                'status' => 'Not found'
            ], 404);
        }
        $rule = [
            'status' => 'boolean',
            'upgraded' => 'boolean',
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $upgraded = !empty($request['upgraded']);
        if (!$upgraded) {
            $subscription = subscriptionDetails($user);
            if (!empty($subscription['price'])) {
                $validator->errors()->add('upgraded', 'Cannot downgrade membership for this user.');
                return response()->json([
                    'status' => 'Bad Request',
                    'errors' => $validator->errors()->messages()
                ], 403);
            }
        }
        $user['upgraded'] = !empty($request['upgraded']);
        $user['active'] = !empty($request['status']);
        $user->save();
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
