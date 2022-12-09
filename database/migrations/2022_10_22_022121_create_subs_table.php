<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSubsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('subs', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('onlyfans_id');
            $table->bigInteger('sub_id');
            $table->string('name');
            $table->string('username');
            $table->string('displayName')->nullable();
            $table->text('avatar')->nullable();
            $table->boolean('active'); //subscribedOnExpiredNow, (1 - active, 0 - expired)
            $table->bigInteger('subscribe_at')->nullable(); //subscribedOnData / subscribeAt
            $table->bigInteger('expired_at')->nullable(); //if subscribedOnExpiredNow, subscribedOnData / expiredAt
            $table->string('duration')->nullable(); //subscribedOnDuration, subscribedOnData / duration
            $table->string('money_spent')->nullable(); //subscribedOnData / totalSumm
            $table->bigInteger('last_seen')->nullable(); //lastSeen
            $table->enum('status', ['followed', 'skipped', 'pending']);
            $table->boolean('allowed')->default(true);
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
        Schema::dropIfExists('subs');
    }
}
