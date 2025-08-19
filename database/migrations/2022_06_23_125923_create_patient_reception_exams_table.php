<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePatientReceptionExamsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('patient_reception_exams', function (Blueprint $table) {
            $table->id();
            $table->string('file', 250)->nullable();
            $table->string('name', 250)->nullable();
            $table->bigInteger('patient_reception_id')->unsigned()->nullable();
            $table->foreign('patient_reception_id')->references('id')->on('patient_receptions')->onDelete('set null');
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
        Schema::dropIfExists('patient_reception_exams');
    }
}
