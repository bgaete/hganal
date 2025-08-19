<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class AddColumnsToPavilionReservationsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('pavilion_reservations', function (Blueprint $table) {
            //
            $table->date('end_date_hospitalized')->nullable();
            DB::statement("ALTER TABLE `pavilion_reservations` CHANGE `reservation_status` `reservation_status` ENUM('CREATED', 'ACCEPTED', 'REJECTED', 'CANCELLED', 'PAID') NOT NULL DEFAULT 'CREATED';");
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
            //
        });
    }
}
