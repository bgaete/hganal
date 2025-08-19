<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddNullableToSurgeonsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('surgeons', function (Blueprint $table) {
            $table->string('id_number', 15)->nullable()->change();
            $table->string('first_name', 50)->nullable()->change();
            $table->string('last_name', 50)->nullable()->change();
            $table->string('second_last_name', 50)->nullable()->change();
            $table->string('email')->nullable()->change();
            $table->string('phone', 25)->nullable()->change();
            $table->string('password')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('surgeons', function (Blueprint $table) {
            //
        });
    }
}
