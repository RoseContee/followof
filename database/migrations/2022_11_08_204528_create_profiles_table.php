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
            $table->string('username')->nullable();
            $table->integer('total_followed')->default(0);
            $table->boolean('follow_tool')->default(true);
            $table->boolean('follow_active_subs')->default(true);
            $table->boolean('follow_expired_subs')->default(true);
            $table->enum('follow_priority', ['active', 'expired'])->default('expired');
            $table->integer('daily_max_follow')->nullable();
            $table->boolean('scan_tool')->default(true);
            $table->bigInteger('scan_interval')->default(172800000); //2 days
            $table->bigInteger('onlyfans_id')->nullable();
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
