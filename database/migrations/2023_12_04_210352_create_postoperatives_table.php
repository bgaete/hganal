<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePostoperativesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('postoperatives', function (Blueprint $table) {
            $table->id();
            $table->string('arsenalero')->nullable();
            $table->string('nurse')->nullable();
            $table->string('tens_pavilion')->nullable();
            $table->string('tens_anesthetist')->nullable();
            $table->dateTime('pavilion_entry_date')->nullable();
            $table->dateTime('anesthesia_start_date')->nullable();
            $table->dateTime('surgery_start_date')->nullable();
            $table->dateTime('surgery_end_date')->nullable();
            $table->integer('duration_surgery')->nullable();
            $table->boolean('is_biopsy')->default(false);
            $table->dateTime('recovery_entry_date')->nullable();
            $table->dateTime('recovery_departure_date')->nullable();
            $table->string('transfer')->nullable();
            $table->text('complications')->nullable();
            $table->string('anesthesia_type')->nullable();
            $table->string('surgery_type')->nullable();
            $table->string('record_responsible')->nullable();
            $table->integer('days_hospitalized')->default(0);

            $table->dateTime('entry_at')->nullable();
            $table->dateTime('discharged_at')->nullable();
            $table->boolean('is_discharged')->default(false);

            $table->bigInteger('pavilion_reservation_id')->unsigned()->nullable();
            $table->foreign('pavilion_reservation_id')->references('id')->on('pavilion_reservations')->onDelete('cascade');

            $table->bigInteger('patient_id')->unsigned()->nullable();
            $table->foreign('patient_id')->references('id')->on('patients')->onDelete('cascade');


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
        Schema::dropIfExists('postoperatives');
    }
}
