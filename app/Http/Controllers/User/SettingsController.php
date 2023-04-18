<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Merchants\StripeMerchant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class SettingsController extends Controller
{
    public function index() {
        $user = User::with(['profile', 'bank'])->find(auth()->id());
        if ($bank = $user['bank']) {
            $bank = [
                'country'        => $bank['country'],
                'currency'       => $bank['currency'],
                'holder_name'    => $bank['holder_name'],
                'bank_name'      => $bank['bank_name'],
                'routing_number' => $bank['routing_number'],
                'account_number' => $bank['account_number'],
                'iban'           => $bank['iban'],
            ];
        }
        return response()->json([
            'email' => $user['email'],
            'bank'  => $bank,
        ]);
    }

    public function updateAccount(Request $request) {
        $user = auth()->user();
        $rule = [
            'email' => ['required', 'email', Rule::unique('users')->ignore($user['id'])],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $user['email'] = $request['email'];
        $user->save();
        if ($user['customer_id']) {
            try {
                $stripe = new StripeMerchant();
                $stripe->updateCustomer($user['customer_id'], [
                    'email' => $user['email'],
                ]);
            } catch (\Exception $exception) {
            }
        }
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function updatePassword(Request $request) {
        $rule = [
            'old_password'  => ['required', 'current_password'],
            'password'      => ['required', 'min:6', 'confirmed'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response()->json([
                'status' => 'Bad Request',
                'errors' => $validator->errors()->messages()
            ], 400);
        }
        $user = auth()->user();
        $user['password'] = bcrypt($request['password']);
        $user->save();
        return response()->json([
            'status' => 'OK'
        ]);
    }

    public function closeAccount() {
        $user = auth()->user();
        if (($subscription = subscriptionDetails($user))
            && $subscription['active']
            && !empty($subscription['expires_on'])
        ) {
            return response()->json([
                'status' => 'Forbidden',
            ], 403);
        }
        $user->delete();
        return response()->json([
            'status' => 'Unauthorized',
        ], 401);
    }

    public function saveBank(Request $request) {
        $rule = [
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
        $user = auth()->user();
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
        return response()->json([
            'status' => 'OK',
        ], 201);
    }

    public function deleteBank() {
        auth()->user()->bank()->delete();
        return response()->json(null, 204);
    }
}
