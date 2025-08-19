<?php

namespace Database\Seeders;


use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ClinicSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('clinics')->insert([
            [
                'id' => 1,
                'name' => 'Lo Barnechea',
                'address' => 'Av. Principal 123',
                'color' => '#FFFFFF',
                'abreviation' => 'H1',
                'phone' => '+56 987654321',
                'email' => 'ladehesa@huinganal.cl',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'id' => 2,
                'name' => 'Vitacura',
                'address' => 'Calle Norte 456',
                'color' => '#FF5733',
                'abreviation' => 'H2',
                'phone' => '+56 987654322',
                'email' => 'vitacura@huinganal.cl',
                'created_at' => now(),
                'updated_at' => now()
            ],

        ]);
    }
}
