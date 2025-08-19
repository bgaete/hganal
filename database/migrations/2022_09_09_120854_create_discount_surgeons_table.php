<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDiscountSurgeonsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('discount_surgeons', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('surgeon_id')->unsigned()->nullable();
            $table->foreign('surgeon_id')->references('id')->on('surgeons')->onDelete('cascade');
            $table->string('discount');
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
        Schema::dropIfExists('discount_surgeons');
    }
}
