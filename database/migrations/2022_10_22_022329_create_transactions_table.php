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
            $table->string('subscription_id'); // transaction ID
            $table->string('invoice_id')->nullable();
            $table->string('price_id');
            $table->string('product_id');
            $table->string('amount');
            $table->bigInteger('membership_id');
            $table->bigInteger('offer_id')->nullable();
            $table->integer('period')->nullable();
            $table->string('unit')->nullable();
            $table->string('started_at')->nullable();
            $table->string('end_at')->nullable();
            $table->enum('type', ['start', 'renew', 'recurring', 'cancel']);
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
