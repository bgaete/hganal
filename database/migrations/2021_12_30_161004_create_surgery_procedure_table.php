<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSurgeryProcedureTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('surgery_procedure', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('procedure_id')->unsigned()->nullable();
            $table->foreign('procedure_id')->references('id')->on('procedures')->onDelete('set null');
            $table->bigInteger('surgery_id')->unsigned()->nullable();
            $table->foreign('surgery_id')->references('id')->on('surgeries')->onDelete('set null');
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
        Schema::dropIfExists('surgery_procedure');
    }
}
