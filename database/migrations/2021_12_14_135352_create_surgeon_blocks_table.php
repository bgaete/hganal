<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSurgeonBlocksTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('surgeon_blocks', function (Blueprint $table) {
            $table->id();
            $table->time('start_time');
            $table->time('end_time');
            $table->integer('day_of_week');
            $table->bigInteger('surgeon_id')->unsigned()->nullable();
            $table->foreign('surgeon_id')->references('id')->on('surgeons')->onDelete('cascade');
            $table->bigInteger('pavilion_id')->unsigned()->nullable();
            $table->foreign('pavilion_id')->references('id')->on('pavilions')->onDelete('cascade');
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
        Schema::dropIfExists('surgeon_blocks');
    }
}
