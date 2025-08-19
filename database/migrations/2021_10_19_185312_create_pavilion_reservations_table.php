<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePavilionReservationsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('pavilion_reservations', function (Blueprint $table) {
            $table->id();

            $table->dateTime('request_date');
            $table->dateTime('start_date');
            $table->dateTime('end_date');
            $table->dateTime('real_start_date')->nullable();
            $table->dateTime('real_end_date')->nullable();

            $table->boolean('is_hospitalized')->default(false);
            $table->boolean('is_block')->default(false);

            $table->integer('hospitalized_days')->default(0);
            $table->enum('room_type', ['INDIVIDUAL', 'SHARED'])->nullable();
            $table->string('room_name')->nullable();

            $table->boolean('require_anesthetist_staff')->default(false);
            $table->boolean('latex_allergy')->default(false);

            $table->text('surgical_instruments')->nullable();
            $table->text('special_clinical_supplies_equipment')->nullable();
            $table->text('other_observations')->nullable();
            $table->text('other_allergies')->nullable();
            $table->longText('price')->nullable()->comment('json');

            $table->longText('procedures')->nullable()->comment('json'); // podrian ser relacionadas
            $table->longText('surgeon_team')->nullable()->comment('json'); // podrían ser relacionadas
            $table->longText('surgeon_data')->nullable()->comment('json');
            $table->longText('additional_surgeon_team')->nullable()->comment('json'); // podrían ser relacionadas

            $table->enum('reservation_status', ['CREATED', 'ACCEPTED', 'REJECTED', 'CANCELLED'])->default('CREATED');
            $table->text('reservation_status_message')->nullable();

            $table->bigInteger('pavilion_id')->unsigned()->nullable();
            $table->foreign('pavilion_id')->references('id')->on('pavilions')->onDelete('set null');

            $table->bigInteger('patient_id')->unsigned()->nullable();
            $table->foreign('patient_id')->references('id')->on('patients')->onDelete('set null');

            $table->bigInteger('surgeon_id')->unsigned()->nullable();
            $table->foreign('surgeon_id')->references('id')->on('surgeons')->onDelete('set null');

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
        Schema::dropIfExists('pavillion_requests');
    }
}
