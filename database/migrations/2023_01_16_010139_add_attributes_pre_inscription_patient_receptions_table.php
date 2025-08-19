<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddAttributesPreInscriptionPatientReceptionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('patient_receptions', function (Blueprint $table) {
            $table->dateTime('pre_inscription_date_at')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('patient_receptions', function (Blueprint $table) {
            $table->dropColumn('pre_inscription_date_at');
        });
    }
}
