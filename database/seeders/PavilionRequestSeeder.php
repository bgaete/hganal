<?php

namespace Database\Seeders;
use App\Models\PavilionReservation;
use Illuminate\Database\Seeder;

class PavilionRequestSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        PavilionReservation::factory()->count(30)->create();
    }
}
