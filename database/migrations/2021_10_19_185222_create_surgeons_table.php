<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSurgeonsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('surgeons', function (Blueprint $table) {
            $table->id();
            $table->boolean('is_block')->default(false);
            $table->string('id_number', 15);
            $table->enum('id_number_type', ['RUT', 'PASSPORT', 'DNI', 'OTHERS'])->default('RUT');
            $table->string('first_name', 50);
            $table->string('last_name', 25);
            $table->string('second_last_name', 25)->nullable();
            $table->string('address', 100)->nullable();
            $table->string('phone_code', 5)->default('+56');
            $table->integer('phone')->nullable();
            $table->string('medical_consultation_address', 100)->nullable();
            $table->string('medical_consultation_phone_code', 5)->default('+56');
            $table->integer('medical_consultation_phone')->nullable();
            $table->date('birthdate')->nullable();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->string('photo', 250)->nullable();
            $table->rememberToken();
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
        Schema::dropIfExists('surgeons');
    }
}
