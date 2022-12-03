<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateWithdrawalsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('withdrawals', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('user_id');
            $table->string('amount');
            $table->string('country');
            $table->string('currency');
            $table->string('holder_name');
            $table->string('bank_name');
            $table->string('routing_number');
            $table->string('account_number')->nullable();
            $table->string('iban')->nullable();
            $table->enum('status', ['pending', 'verified', 'in-progress', 'completed', 'canceled', 'rejected'])->default('pending');
            $table->text('reason')->nullable();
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
        Schema::dropIfExists('withdrawals');
    }
}
