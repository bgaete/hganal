<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddDatePayAndTotalToPavilionReservationsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('pavilion_reservations', function (Blueprint $table) {
            $table->dateTime('pay_date')->nullable();
            $table->double('total', [13, 2])->nullable();
        });

        $pavilionReservations = \App\Models\PavilionReservation::all();
        foreach ($pavilionReservations as $pavilionReservation){
            $pavilionReservation->total = $pavilionReservation->price['totals']['total'];
            $pavilionReservation->save();
        }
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
