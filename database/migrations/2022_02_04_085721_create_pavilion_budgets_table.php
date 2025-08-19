<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class CreatePavilionBudgetsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('pavilion_budgets', function (Blueprint $table) {

            $table->id();

            $table->dateTime('budget_date');
            $table->dateTime('start_date');
            $table->dateTime('end_date');

            $table->boolean('is_hospitalized')->default(false);

            $table->integer('hospitalized_days')->default(0);
            $table->enum('room_type', ['INDIVIDUAL', 'SHARED'])->nullable();

            $table->boolean('require_anesthetist_staff')->default(false);

            $table->longText('price')->nullable()->comment('json');
            $table->longText('patient')->nullable()->comment('json');
            $table->longText('procedures')->nullable()->comment('json');
            $table->longText('surgeon')->nullable()->comment('json');

            $table->bigInteger('patient_id')->unsigned()->nullable();
            $table->foreign('patient_id')->references('id')->on('patients')->onDelete('set null');

            $table->bigInteger('surgeon_id')->unsigned()->nullable();
            $table->foreign('surgeon_id')->references('id')->on('surgeons')->onDelete('set null');

            $table->timestamps();
        });

        DB::update("ALTER TABLE pavilion_budgets AUTO_INCREMENT = 10000;");
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('pavilion_budgets');
    }
}
