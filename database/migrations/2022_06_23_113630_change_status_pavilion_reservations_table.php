<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class ChangeStatusPavilionReservationsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('pavilion_reservations', function (Blueprint $table) {
            $table->boolean('is_paid')->default(0);

        });
        $this->load();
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

    public function load(){
        $reservations = \App\Models\PavilionReservation::where('reservation_status','PAID')->get();
        foreach ($reservations as $reservation){
            $reservation->is_paid = 1;
            $reservation->reservation_status = 'ACCEPTED';
            $reservation->save();
        }
        DB::statement("ALTER TABLE `pavilion_reservations` CHANGE `reservation_status` `reservation_status` ENUM('CREATED', 'ACCEPTED', 'REJECTED', 'CANCELLED', 'PATIENT_RECEIVED', 'SURGERY_PERFORMED') NOT NULL DEFAULT 'CREATED';");
    }
}
