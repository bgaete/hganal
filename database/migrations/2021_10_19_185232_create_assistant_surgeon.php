<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAssistantSurgeon extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('assistant_surgeon', function (Blueprint $table) {
            $table->bigInteger('surgeon_id')->unsigned()->nullable();
            $table->foreign('surgeon_id')->references('id')->on('surgeons')->onDelete('cascade');
            $table->bigInteger('assistant_id')->unsigned()->nullable();
            $table->foreign('assistant_id')->references('id')->on('assistants')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('assistant_surgeon');
    }
}
