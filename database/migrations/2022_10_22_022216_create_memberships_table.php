<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMembershipsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('memberships', function (Blueprint $table) {
            $table->id();
            $table->string('product_id')->comment('stripe id of this product.');
            //$table->string('name')->unique();
            //$table->text('description')->nullable();
            $table->string('price', 8);
            $table->tinyInteger('period'); //Maximum of one year interval allowed (1 year, 12 months, or 52 weeks).
            $table->enum('unit', ['month', 'year'])->default('month'); //day, week, month or year
            $table->integer('follow_limit')->nullable();
            $table->integer('order')->default(0);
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
        Schema::dropIfExists('memberships');
    }
}
