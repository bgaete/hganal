<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSurgeonTeamsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('surgeon_teams', function (Blueprint $table) {

            $table->id();
            $table->string('id_number', 15);
            $table->enum('id_number_type', ['RUT', 'PASSPORT', 'DNI', 'OTHERS'])->default('RUT');
            $table->string('first_name', 50);
            $table->string('last_name', 25);
            $table->string('second_last_name', 25)->nullable();
            $table->string('address', 100)->nullable();
            $table->string('phone_code', 5)->default('+56');
            $table->integer('phone')->nullable();
            $table->string('role')->nullable();
            $table->boolean('is_principal')->default(false);
            $table->bigInteger('surgeon_id')->unsigned()->nullable();
            $table->foreign('surgeon_id')->references('id')->on('surgeons')->onDelete('cascade');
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
        Schema::dropIfExists('medical_teams');
    }
}
