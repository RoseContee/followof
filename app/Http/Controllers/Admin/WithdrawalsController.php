<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal;
use Illuminate\Http\Request;

class WithdrawalsController extends Controller
{
    public function index() {
        $withdrawals = Withdrawal::with(['user'])
            ->whereHas('user', function($query) {
                $query->where('active', true);
            })
            ->orderBy('created_at', 'desc')
            ->get();
        $data = [];
        foreach ($withdrawals as $withdrawal) {
            $data[] = [
                'id'    => $withdrawal['id'],
                'email' => $withdrawal['user']['email'] ?? null,
                'country' => $withdrawal['country'],
                'amount' => $withdrawal['amount'],
                'status' => $withdrawal['status'],
                'reason' => $withdrawal['reason'],
                'created_at' => strtotime($withdrawal['created_at']) * 1000
            ];
        }
        return response()->json($data);
    }

    public function show($id) {
        $withdrawal = Withdrawal::with(['user'])
            ->where('id', $id)
            ->whereHas('user', function($query) {
                $query->where('active', true);
            })->first();
        if (!$withdrawal) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        return response()->json([
            'withdrawal' => [
                'email'         => $withdrawal['user']['email'] ?? null,
                'amount'        => $withdrawal['amount'],
                'country'       => $withdrawal['country'],
                'currency'      => $withdrawal['currency'],
                'holder_name'   => $withdrawal['holder_name'],
                'bank_name'     => $withdrawal['bank_name'],
                'routing_number' => $withdrawal['routing_number'],
                'account_number' => $withdrawal['account_number'],
                'iban'          => $withdrawal['iban'],
                'status'        => $withdrawal['status'],
                'reason'        => $withdrawal['reason'],
                'created_at'    => strtotime($withdrawal['created_at']) * 1000
            ]
        ]);
    }

    public function update(Request $request, $id) {
        $withdrawal = Withdrawal::with(['user', 'user.profile'])
            ->where('id', $id)
            ->whereHas('user', function($query) {
                $query->where('active', true);
            })->first();
        if (!$withdrawal) {
            return response()->json([
                'status' => 'Not found',
            ], 404);
        }
        $status = $withdrawal['status'];
        if (in_array($status, ['completed', 'rejected', 'canceled'])) {
            return response()->json([
                'status' => 'Forbiden'
            ], 403);
        }
        if ($status == 'pending') {
            $rule = [
                'status' => ['in:verified,in-progress,completed,rejected']
            ];
        } else if ($status == 'verified') {
            $rule = [
                'status' => ['in:in-progress,completed,rejected']
            ];
        } else { // in-progress
            $rule = [
                'status' => ['in:completed,rejected']
            ];
        }
        if ($request['status'] == 'rejected') {
            if (!($profile = $withdrawal['user']['profile'])) {
                $profile = $withdrawal['user']->profile()->create();
            }
            $profile['referral_balance'] = $profile['referral_balance'] + $withdrawal['amount'];
            $profile->save();
        }
        $withdrawal['status'] = $request['status'];
        $withdrawal['reason'] = $request['reason'];
        $withdrawal->save();
        return response()->json([
            'status' => 'OK'
        ]);
    }
}
