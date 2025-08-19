<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePostoperativeAdverseEventsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('postoperative_adverse_events', function (Blueprint $table) {
            $table->id();
            $table->dateTime('date'); // Fecha del evento
            $table->string('service'); // Servicio donde ocurrió el evento
            $table->string('option'); // Indique que opción describe el evento
            $table->string('shift'); // Turno diurno o en turno
            $table->string('category'); // a que categoría asignaría el evento
            $table->text('facts_ocurred'); // Escriba y explique como ocurrieron los hechos
            $table->text('taken_actions'); // Escriba y explique las acciones tomadas
            $table->string('improvements_suggestion'); // Mejoras sugeridas
            $table->string('professional_name'); // Nombre del profesional
            $table->string('professional_position'); // Cargo del profesional
            $table->string('professional_service'); // Servicio al cual pertenece el profesional
            $table->string('professional_email'); // Correo electrónico del profesional
            $table->boolean('is_reported')->default(false); // Paciente o familiar informado del incidente
            $table->string('responsible_reported'); // Nombre de personal que informó

            $table->bigInteger('postoperative_id')->unsigned()->nullable();
            $table->foreign('postoperative_id')->references('id')->on('postoperatives')->onDelete('cascade');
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
        Schema::dropIfExists('postoperative_adverse_events');
    }
}
