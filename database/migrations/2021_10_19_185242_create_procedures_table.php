<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateProceduresTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('procedures', function (Blueprint $table) {
            $table->id();
            $table->string('code');
            $table->string('name');
            $table->string('abbreviation')->nullable();
            $table->time('time_block');
            $table->double('price_base', 13, 2)->nullable();
            $table->double('price_hospitalization_ambulatory', 13, 2)->nullable();
            $table->double('price_hospitalization_night_shared', 13, 2)->nullable();
            $table->double('price_hospitalization_night_individual', 13, 2)->nullable();
            $table->double('price_supplies', 13, 2)->nullable();
            $table->double('price_medicines', 13, 2)->nullable();
            $table->double('price_right_to_pavilion', 13, 2)->nullable();
            $table->double('price_anesthetist', 13, 2)->nullable();
            $table->enum('is_hospitalization_type',['AMBULATORY','NIGHT','BOTH'])->default('BOTH');
            $table->boolean('is_active')->default(1);
            $table->bigInteger('procedure_category_id')->unsigned()->nullable();
            $table->foreign('procedure_category_id')->references('id')->on('procedure_categories')->onDelete('set null');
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
        Schema::dropIfExists('procedures');
    }
}
