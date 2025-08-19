<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePatientReceptionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('patient_receptions', function (Blueprint $table) {
            $table->id();
            $table->boolean('is_pcr_positive')->default(0);
            $table->boolean('has_mobility_pass_enabled')->default(0);
            $table->double('inlet_temperature', 13, 2)->nullable();
            $table->datetime('date_admission')->nullable();
            $table->bigInteger('pavilion_reservation_id')->unsigned()->nullable();
            $table->foreign('pavilion_reservation_id')->references('id')->on('pavilion_reservations')->onDelete('set null');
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
        Schema::dropIfExists('patient_receptions');
    }
}
