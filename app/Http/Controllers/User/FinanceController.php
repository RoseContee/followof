<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinanceController extends Controller
{
    public function requestWithdraw(Request $request) {
        $user = auth()->user()->with([
            'profile',
            'withdrawals' => function($query) {
                $query->pending();
            }
        ])->first();
        $max = min($user['profile']['referral_balance'] ?? 0, 200);
        if ($max < 30) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'There is not enough balance to be withdrawn.'
            ]);
        }
        $rule = [
            'amount'         => ['required', 'numeric', "between:30,{$max}"],
            'country'        => ['required'],
            'currency'       => ['required'],
            'holder_name'    => ['required'],
            'bank_name'      => ['required'],
            'routing_number' => ['required'],
            'account_number' => ['required_without:iban'],
            'iban'           => ['required_without:account_number'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        if (count($user['withdrawals'])) {
            return response()->json([
                'status' => 'Forbidden',
                'message' => 'Another withdrawal is in progress. Cannot process current request.',
            ], 403);
        }
        $user->bank()->updateOrCreate([
            'user_id' => $user['id'],
        ], [
            'country'        => $request['country'],
            'currency'       => $request['currency'],
            'holder_name'    => $request['holder_name'],
            'bank_name'      => $request['bank_name'],
            'routing_number' => $request['routing_number'],
            'account_number' => $request['account_number'],
            'iban'           => $request['iban'],
        ]);
        $user->withdrawals()->create([
            'user_id'        => $user['id'],
            'amount'         => $request['amount'],
            'country'        => $request['country'],
            'currency'       => $request['currency'],
            'holder_name'    => $request['holder_name'],
            'bank_name'      => $request['bank_name'],
            'routing_number' => $request['routing_number'],
            'account_number' => $request['account_number'],
            'iban'           => $request['iban'],
            'status'         => 'pending',
        ]);
        $profile = $user['profile'];
        $profile['referral_balance'] = $profile['referral_balance'] - $request['amount'];
        $profile->save();
        return response()->json([
            'balance' => floatval($profile['referral_balance']),
        ]);
    }
}
