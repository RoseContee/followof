<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateProfilesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('profiles', function (Blueprint $table) {
            $table->bigInteger('user_id')->primary();
            $table->string('country', 5)->nullable();
            $table->string('referral_balance')->default(0)->comment('The credit amount they received when someone used their referral link.');
            $table->string('name')->nullable()->comment('The name they input when start subscription.');
            $table->boolean('follow_tool')->default(true);
            $table->boolean('follow_active_subs')->default(true);
            $table->boolean('follow_expired_subs')->default(true);
            $table->enum('follow_priority', ['active', 'expired'])->default('expired');
            $table->enum('follow_order', [0, 1, 2, 3])->default(0);
            $table->integer('daily_max_follow')->nullable();
            $table->boolean('scan_tool')->default(true);
            $table->bigInteger('scan_interval')->default(172800000); //2 days
            $table->boolean('time_waster_helper')->default(true);
            $table->bigInteger('onlyfans_id')->nullable()->comment('The id of onlyfans account.');
            $table->string('username')->nullable()->comment('The username of onlyfans account but they can change.');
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
        Schema::dropIfExists('profiles');
    }
}
