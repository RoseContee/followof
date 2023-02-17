<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::get('country'        , 'IndexController@country');
Route::get('settings'       , 'IndexController@settings');
Route::post('tracking'      , 'IndexController@tracking');
Route::post('contact'       , 'IndexController@contact');
Route::get('app/signinfo'   , 'IndexController@signinfo');
Route::post('stripe/webhook', 'User\FinanceController@webhook')->name('stripe-webhook');

/*
 * Extension Route
 */
Route::group([
    'namespace' => 'Extension',
    'prefix' => 'app',
], function() {
    Route::group([
        'middleware' => ['guest'],
    ], function() {
        Route::post('login'         , 'AuthController@login');
        Route::post('refresh-token' , 'AuthController@refreshToken');
        Route::post('register'      , 'AuthController@register');
    });

    Route::group([
        'middleware' => ['auth'],
    ], function() {
        Route::post('log'       ,'LogController@saveIntervalLog');
        Route::post('log/api'   ,'LogController@saveAPILog');
    });

    Route::group([
        'middleware' => ['auth'],
        'prefix'    => 'v1',
    ], function() {
        Route::get('me' , 'V1Controller@me');
        Route::post('me', 'V1Controller@saveProfile');

        Route::post('onlyfans'                      , 'V1Controller@attachOnlyfans');
        Route::put('onlyfans/{id}'                  , 'V1Controller@updateOnlyfans');
        Route::post('onlyfans/{id}/subs'            , 'V1Controller@saveOnlyfanSubs');
        Route::put('onlyfans/{id}/scan'             , 'V1Controller@saveOnlyfansScan');
        Route::get('onlyfans/{id}/subs/{sub_id}'    , 'V1Controller@checkSub');
        Route::put('onlyfans/{id}/follow/{sub_id}'  , 'V1Controller@saveOnlyfansFollow');
        Route::put('onlyfans/{id}/skip'             , 'V1Controller@skipError');
        Route::put('onlyfans/{id}/updateFollowStatus', 'V1Controller@updateFollowStatus');
    });
});


/*
 * User Route
 */
Route::group([
    'namespace' => 'User',
    'prefix' => 'web',
], function () {
    Route::group([
        'middleware' => ['guest']
    ], function () {
        Route::post('login'             , 'AuthController@login');
        Route::post('refresh-token'     , 'AuthController@refreshToken');
        Route::post('password-forgot'   , 'AuthController@forgot');
        Route::get('password-reset-token', 'AuthController@resetToken');
        Route::post('password-reset'    , 'AuthController@reset');
        Route::post('register'          , 'AuthController@register');
    });

    Route::group([
        'middleware' => ['auth']
    ], function () {
        Route::get('me'         , 'HomeController@index');
        Route::get('dashboard'  , 'HomeController@dashboard');
        Route::get('subs'       , 'HomeController@subs');
        Route::put('subs'       , 'HomeController@updateSub');
        Route::post('profile'   , 'HomeController@saveProfile');

        Route::get('settings'   , 'SettingsController@index');
        Route::put('account'    , 'SettingsController@updateAccount');
        Route::put('password'   , 'SettingsController@updatePassword');
        Route::delete('account' , 'SettingsController@closeAccount');
        Route::post('bank'      , 'SettingsController@saveBank');
        Route::put('bank'       , 'SettingsController@saveBank');
        Route::delete('bank'    , 'SettingsController@deleteBank');

        Route::get('referral'   , 'ReferralController@index');
        Route::post('referral'  , 'ReferralController@create');
        Route::put('referral'   , 'ReferralController@update');
        Route::delete('referral', 'ReferralController@destroy');

        Route::post('feedback'  , 'FeedbackController@submitFeedback');

        Route::get('plans'                  , 'FinanceController@plans');
        Route::post('withdraw'              , 'FinanceController@requestWithdraw');
        Route::post('subscription'          , 'FinanceController@subscription');
        Route::post('upgrade'               , 'FinanceController@upgrade');
        Route::delete('subscription/cancel' , 'FinanceController@cancelSubscription');

        Route::get('pending-payment'            , 'FinanceController@pendingPayment');
        Route::delete('cancel-pending-payment'  , 'FinanceController@cancelPendingPayment');
    });
});


/*
 * Admin Route
 */
Route::group([
    'namespace' => 'Admin',
    'prefix' => 'admin',
], function () {
    Route::group([
        'middleware' => ['guest:admin']
    ], function () {
        Route::post('login'             , 'AuthController@login');
        Route::post('refresh-token'     , 'AuthController@refreshToken');
        Route::post('password-forgot'   , 'AuthController@forgot');
        Route::get('password-reset-token', 'AuthController@resetToken');
        Route::post('password-reset'    , 'AuthController@reset');
    });

    Route::group([
        'middleware' => ['auth:admin']
    ], function () {
        Route::get('feedbacks/un-reads' , 'FeedbacksController@unReads');
        Route::post('feedbacks/read'    , 'FeedbacksController@markAsRead');

        Route::post('faqs/order'        , 'FAQController@saveOrder');

        Route::put('referrals/prices'   , 'ReferralsController@savePrices');

        Route::resources([
            'users'         => 'UsersController',
            'subs'          => 'SubsController',
            'faqs'          => 'FAQController',
            'feedbacks'     => 'FeedbacksController',
            'referrals'     => 'ReferralsController',
            'withdrawals'   => 'WithdrawalsController',
            'announcements' => 'AnnouncementsController',
            'logs'          => 'LogsController',
        ]);

        Route::put('users/{id}/setting', 'UsersController@updateSetting');

        Route::put('announcements/{id}/update', 'AnnouncementsController@updateAnnouncement');

        Route::get('settings'   , 'SettingsController@index');
        Route::post('settings'  , 'SettingsController@saveSetting');
        Route::post('password'  , 'SettingsController@updatePassword');

        Route::get('usage'      , 'SettingsController@usage');
    });
});
