<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddAttributesPreInscriptionPavilionReservationsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('pavilion_reservations', function (Blueprint $table) {
            $table->string('token_pre_inscription')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('pavilion_reservations', function (Blueprint $table) {
            $table->dropColumn('token_pre_inscription');
        });
    }
}
