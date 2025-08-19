<?php

namespace Database\Seeders;




use App\Models\Pavilion;
use Illuminate\Database\Seeder;


class PavilionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Pavilion::factory()->count(10)->create();
    }
}
