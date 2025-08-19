<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePatientsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('patients', function (Blueprint $table) {
            $table->id();
            $table->string('id_number', 15);
            $table->enum('id_number_type', ['RUT', 'PASSPORT', 'DNI', 'OTHERS'])->default('RUT');
            $table->string('first_name', 50);
            $table->string('last_name', 25);
            $table->string('second_last_name', 25)->nullable();
            $table->string('email');
            $table->string('address', 100)->nullable();
            $table->string('phone_code', 5)->default('+56');
            $table->integer('phone')->nullable();
            $table->string('contact_name', 50);
            $table->string('contact_phone_code', 5)->default('+56');
            $table->integer('contact_phone')->nullable();
            $table->date('birthdate')->nullable();
            $table->text('allergies')->nullable();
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
        Schema::dropIfExists('patients');
    }
}
