<?php

namespace Database\Seeders;




use App\Models\Patient;
use Carbon\Carbon;
use Illuminate\Database\Seeder;


class PatientSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

         $objects = [
             [
                 'id_number' => '18.361.842-3',
                 'id_number_type' => 'RUT',
                 'first_name' => 'Victor Javier',
                 'last_name'=> 'Araya',
                 'second_last_name'=> 'Delgado',
                 'phone'=>981516307,
                 'birthdate'=>Carbon::parse('1993-06-26'),
             ],
             [
                 'id_number' => '13.724.125-3',
                 'id_number_type' => 'RUT',
                 'first_name' => 'Marcelo Javier',
                 'last_name'=> 'Gallardo',
                 'second_last_name'=> 'Perez',
                 'phone'=>981516307,
                 'birthdate'=>Carbon::parse('1990-03-11'),
             ],
             [
                 'id_number' => '14.151.692-1',
                 'id_number_type' => 'DNI',
                 'first_name' => 'Felipe',
                 'last_name'=> 'Penailillo',
                 'second_last_name'=> 'Penavilla',
                 'phone'=>981516307,
                 'birthdate'=>Carbon::parse('1992-01-26'),
             ],
             [
                 'id_number' => 'JP34322423',
                 'id_number_type' => 'PASSPORT',
                 'first_name' => 'Momo',
                 'last_name'=> 'Hirai',
                 'second_last_name'=> null,
                 'phone'=>2323212,
                 'birthdate'=>Carbon::parse('1993-06-26'),
             ],
             [
                 'id_number' => 'KR2312321',
                 'id_number_type' => 'PASSPORT',
                 'first_name' => 'Nayeon',
                 'last_name'=> 'Im',
                 'second_last_name'=> '',
                 'phone'=>85323223,
                 'birthdate'=>Carbon::parse('1993-07-16'),
             ],
         ];

         foreach ($objects as $object){
             Patient::create($object);
         }

        Patient::factory()->count(100)->create();
    }
}
