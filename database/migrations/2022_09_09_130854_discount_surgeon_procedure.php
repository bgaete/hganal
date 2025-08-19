<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class DiscountSurgeonProcedure extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('discount_surgeon_procedure', function (Blueprint $table) {
            $table->bigInteger('discount_surgeon_id')->unsigned()->nullable();
            $table->foreign('discount_surgeon_id')->references('id')->on('discount_surgeons')->onDelete('cascade');
            $table->bigInteger('procedure_id')->unsigned()->nullable();
            $table->foreign('procedure_id')->references('id')->on('procedures')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('discount_surgeon_procedure');
    }
}
