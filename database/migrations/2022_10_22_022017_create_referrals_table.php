<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateReferralsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('referrals', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['offer', 'referral'])->default('referral');
            $table->bigInteger('user_id')->nullable();
            $table->string('name')->nullable();
            $table->string('code')->unique()->comment('It may contain sub url for offer.');
            $table->text('description')->nullable();
            $table->decimal('discount')->nullable()->comment('It is only for offer.');
            $table->enum('discount_type', [null, '$', '%'])->nullable()->comment('It is only for offer.');
            $table->bigInteger('clicks')->default(0);
            $table->bigInteger('signups')->default(0);
            $table->bigInteger('upgrades')->default(0);
            $table->boolean('default')->default(false);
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
        Schema::dropIfExists('referrals');
    }
}
