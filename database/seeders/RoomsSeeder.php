<?php

namespace Database\Seeders;


use App\Models\Room;
use Illuminate\Database\Seeder;


class RoomsSeeder extends Seeder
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
                 'type' => 'SHARED',
                 'code' => 'ROOM-01',
                 'price' => '300.000'
             ],
             [
                'type' => 'INDIVIDUAL',
                'code' => 'ROOM-02',
                'price' => '500.000'
             ],
            ];
             
         foreach ($objects as $object){
            $room_object = new Room($object);
            $room_object->save();
         }
    }
}
