<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTransactionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('user_id');
            $table->string('customer_id');
            $table->string('subscription_id');
            $table->string('invoice_id')->nullable();
            $table->text('invoice_url')->nullable();
            $table->string('invoice_number')->nullable();
            $table->integer('membership_id')->nullable();
            $table->bigInteger('offer_id')->nullable();
            $table->string('amount')->nullable();
            $table->integer('period')->nullable();
            $table->string('unit')->nullable();
            $table->string('started_at')->nullable();
            $table->string('end_at')->nullable();
            $table->enum('type', ['start', 'recurring', 'cancel']);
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
        Schema::dropIfExists('transactions');
    }
}
