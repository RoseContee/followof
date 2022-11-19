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

Route::group([
    'namespace' => 'User',
], function () {
    Route::group([
        'middleware' => ['guest:sanctum']
    ], function () {
    });

    Route::group([
        'middleware' => ['auth:sanctum']
    ], function () {
    });
});

Route::group([
    'namespace' => 'Extension',
], function() {
    Route::group([
        'prefix'    => 'v1',
    ], function() {
        Route::group([
            'middleware' => ['guest:sanctum'],
        ], function() {
            Route::post('login'     , 'V1Controller@login');
            Route::post('register'  , 'V1Controller@register');
        });

        Route::group([
            'middleware' => ['auth:sanctum'],
        ], function() {
            Route::get('me' , 'V1Controller@me');
            Route::post('me', 'V1Controller@saveProfile');

            Route::post('onlyfans'                      , 'V1Controller@attachOnlyfans');
            Route::put('onlyfans/{id}'                  , 'V1Controller@updateOnlyfans');
            Route::post('onlyfans/{id}/subs'            , 'V1Controller@saveOnlyfanSubs');
            Route::put('onlyfans/{id}/scan'             , 'V1Controller@saveOnlyfansScan');
            Route::put('onlyfans/{id}/follow/{sub_id}'  , 'V1Controller@saveOnlyfansFollow');
        });
    });

    Route::group([
        'middleware' => ['auth:sanctum'],
    ], function() {
        Route::post('log'       ,'LogController@saveIntervalLog');
        Route::post('log/api'   ,'LogController@saveAPILog');
    });
});
