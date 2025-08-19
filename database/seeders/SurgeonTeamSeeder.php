<?php

namespace Database\Seeders;
use App\Models\SurgeonTeam;
use Illuminate\Database\Seeder;


class SurgeonTeamSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        SurgeonTeam::factory()->count(10)->create();
    }
}
