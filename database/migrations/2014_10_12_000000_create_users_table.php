<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->string('customer_id')->nullable();
            $table->integer('membership_id')->nullable();
            $table->bigInteger('membership_expired_at')->nullable();
            $table->string('subscription_id')->nullable();
            $table->string('subscription_price')->nullable();
            $table->boolean('subscription_active')->nullable();
            $table->string('last_payment_intent')->nullable();
            $table->bigInteger('referral_id')->nullable();
            $table->bigInteger('signup_refer')->nullable();
            $table->boolean('upgraded')->default(false);
            $table->dateTime('trial_start')->nullable();
            $table->boolean('active')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('users');
    }
}
