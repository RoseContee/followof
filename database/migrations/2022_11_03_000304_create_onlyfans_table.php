<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateOnlyfansTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('onlyfans', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('user_id');
            $table->bigInteger('onlyfans_id');
            $table->string('name');
            $table->string('username');
            $table->text('avatar')->nullable();
            $table->string('subscribePrice', 10);
            $table->string('performerTop', 10)->nullable()->comment('% for admin table');
            $table->string('lifetime_balance', 20)->nullable();
            $table->string('pending_balance', 20)->nullable();
            $table->text('payout_stats')->nullable();
            $table->integer('all')->default(0);
            $table->integer('active')->default(0);
            $table->integer('expired')->default(0);
            $table->integer('following')->default(0);
            $table->bigInteger('scanned_at')->nullable();
            $table->integer('total_followed')->default(0);
            $table->integer('followed_active')->default(0);
            $table->integer('followed_expired')->default(0);
            $table->bigInteger('followed_at')->nullable();
            $table->text('cookie')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('onlyfans');
    }
}
