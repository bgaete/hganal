<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
//        $this->call(SurgerySeeder::class);
//        $this->call( PatientSeeder::class);
//        $this->call( PavilionSeeder::class);
//        $this->call( PavilionReservationSeeder::class);
//        $this->call( SurgeonTeamSeeder::class);
        $this->call(SettingSeeder::class);
        $this->call(ScheduleTestSeeder::class);
        $this->call(ProcedureSeeder::class);
        $this->call(PermissionSeeder::class);
        $this->call(DataCvsPavilionPatientSeeder::class);
    }
}
