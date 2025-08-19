<?php

namespace Database\Seeders;




use App\Models\HolidaysCalendar;
use Carbon\Carbon;
use Illuminate\Database\Seeder;


class HolidayCalendarSeeder extends Seeder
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
                 'name' => 'Navidad',
                 'date'=>Carbon::parse('2021-12-25'),
             ],
             [
                 'name' => 'Halloween',
                 'date'=>Carbon::parse('2021-10-31'),
             ],
         ];

         foreach ($objects as $object){
             HolidaysCalendar::create($object);
         }
    }
}
