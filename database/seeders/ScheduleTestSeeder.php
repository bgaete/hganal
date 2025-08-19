<?php

namespace Database\Seeders;

use App\Models\Assistant;
use App\Models\Pavilion;
use App\Models\PavilionReservation;
use App\Models\Surgeon;
use App\Models\Room;
use App\Models\SurgeonTeam;
use App\Models\Procedure;
use App\Models\Surgery;
use App\Models\ProcedureCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ScheduleTestSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

         //SURGERY CATEGORIES
        $procedure_categories = [
            [
                'name' => 'Cráneo',
                'code' => 'ISO-01'
            ],
            [
                'name' => 'Abdomen y EXT',
                'code' => 'ISO-02'
            ],
            [
                'name' => 'Liposucción',
                'code' => 'ISO-03'
            ],
            [
                'name' => 'Mamas',
                'code' => 'ISO-04'
            ],
            [
                'name' => 'CX Combinadas (5)',
                'code' => 'ISO-05'
            ],
            [
                'name' => 'Otros',
                'code' => 'ISO-06'
            ],
        ];
        foreach ($procedure_categories as $procedure_category) {
            ProcedureCategory::create($procedure_category);
        }

        $pavilions = [
            [
                'code' => 'PAB-01',
                'name' => 'Pabellón 1',
                'description' => 'Example 1'
            ],
            [
                'code' => 'PAB-02',
                'name' => 'Pabellón 2',
                'description' => 'Example 2'
            ],
            [
                'code' => 'PAB-03',
                'name' => 'Pabellón 3',
                'description' => 'Example 3'
            ], [
                'code' => 'PAB-04',
                'name' => 'Pabellón 4',
                'description' => 'Example 4'
            ]
        ];
        foreach ($pavilions as $pavilion) {
            $pavilion = new Pavilion($pavilion);
            $pavilion->save();
        }

        $schedules_days = [
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 1,
                'pavilion_id' => 1,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 2,
                'pavilion_id' => 1,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 3,
                'pavilion_id' => 1,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 4,
                'pavilion_id' => 1,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 5,
                'pavilion_id' => 1,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 6,
                'pavilion_id' => 1,
            ],


            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 1,
                'pavilion_id' => 2,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 2,
                'pavilion_id' => 2,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 3,
                'pavilion_id' => 2,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 4,
                'pavilion_id' => 2,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 5,
                'pavilion_id' => 2,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 6,
                'pavilion_id' => 2,
            ],




            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 1,
                'pavilion_id' => 3,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 2,
                'pavilion_id' => 3,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 3,
                'pavilion_id' => 3,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 4,
                'pavilion_id' => 3,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 5,
                'pavilion_id' => 3,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 6,
                'pavilion_id' => 3,
            ],




            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 1,
                'pavilion_id' => 4,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 2,
                'pavilion_id' => 4,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 3,
                'pavilion_id' => 4,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 4,
                'pavilion_id' => 4,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 5,
                'pavilion_id' => 4,
            ],
            [
                'start_time' => '07:00:00',
                'end_time' => '23:00:00',
                'day_of_week' => 6,
                'pavilion_id' => 4,
            ],

        ];

        DB::table('pavilion_schedules')->insert($schedules_days);

        $holidays_calendars = [
            [
                'date' => '2021-11-01',
                'name' => 'Halloween',
            ],
            [
                'date' => '2021-12-25',
                'name' => 'Navidad',
            ],
        ];
        DB::table('holidays_calendars')->insert($holidays_calendars);

        $surgeon = new Surgeon([
            'id_number' => '11.111.111-1',
            'id_number_type' => 'RUT',
            'first_name' => 'Carol',
            'last_name' => 'quiñones',
            'second_last_name' => '',
            'address' => 'Dirección 123',
            'phone_code' => '+56',
            'phone' => '987654321',
            'medical_consultation_address' => 'Medical Dirección 123',
            'medical_consultation_phone_code' => '+56',
            'medical_consultation_phone' => '948707017',
            'email' => 'cquinones@innovaweb.cl',
            'password' => bcrypt('admin123'),
        ]);
        $surgeon->save();

        $assistant = new Assistant([
            'id_number' => '17.570.449-3',
            'id_number_type' => 'RUT',
            'first_name' => 'Carol',
            'last_name' => 'Quiñones',
            'second_last_name' => 'Quiroz',
            'email' => 'cquinonesquiroz@gmail.com',
            'phone_code' => '+56',
            'phone' => '987654321',
            'password' => bcrypt('admin123'),
        ]);
        $assistant->save();

        $surgeon_teams = [
            [
                'id_number' => '22.222.222-2',
                'id_number_type' => 'RUT',
                'first_name' => 'Team',
                'last_name' => 'Cirujano Two',
                'second_last_name' => '',
                'address' => 'Dirección 123',
                'phone_code' => '+56',
                'phone' => '987654321',
                'role' => 'Cirujano',
                'is_principal' => 1,
                'surgeon_id' => 1,
            ],
            [
                'id_number' => '33.333.333-3',
                'id_number_type' => 'RUT',
                'first_name' => 'Team',
                'last_name' => 'Arsenalero Three',
                'second_last_name' => '',
                'address' => 'Dirección 123',
                'phone_code' => '+56',
                'phone' => '987654321',
                'role' => 'Arsenalero',
                'is_principal' => 1,
                'surgeon_id' => 1,
            ],
            [
                'id_number' => '4.4.4-4',
                'id_number_type' => 'RUT',
                'first_name' => 'Team',
                'last_name' => 'Anestesista Four',
                'second_last_name' => '',
                'address' => 'Dirección 123',
                'phone_code' => '+56',
                'phone' => '987654321',
                'role' => 'Anestesista',
                'is_principal' => 1,
                'surgeon_id' => 1,
            ]
        ];

        foreach ($surgeon_teams as $st) {
            $surgeon_team = new SurgeonTeam($st);
            $surgeon_team->save();
        }


        $surgeon = new Surgeon([
            'id_number' => '18.361.842-3',
            'is_block' => true,
            'id_number_type' => 'RUT',
            'first_name' => 'Cirujano Victor',
            'last_name' => 'Araya',
            'second_last_name' => 'Delgado',
            'address' => 'Ing Hyatt 9753',
            'phone_code' => '+56',
            'phone' => '981516307',
            'medical_consultation_address' => 'Medical Dirección 123',
            'medical_consultation_phone_code' => '+56',
            'medical_consultation_phone' => '981516307',
            'email' => 'varaya@innovaweb.cl',
            'password' => bcrypt('admin123'),
        ]);#1142 - INSERT, DELETE command denied to user 'pma'@'localhost' for table 'pma__recent'
        $surgeon->save();




        $surgeon_teams = [
            [
                'id_number' => '22.222.222-2',
                'id_number_type' => 'RUT',
                'first_name' => 'Team VAD',
                'last_name' => 'Cirujano Two',
                'second_last_name' => '',
                'address' => 'Dirección 123',
                'phone_code' => '+56',
                'phone' => '987654321',
                'role' => 'Cirujano',
                'is_principal' => 1,
                'surgeon_id' => $surgeon->id,
            ],
            [
                'id_number' => '33.333.333-3',
                'id_number_type' => 'RUT',
                'first_name' => 'Team VAD',
                'last_name' => 'Arsenalero Three',
                'second_last_name' => '',
                'address' => 'Dirección 123',
                'phone_code' => '+56',
                'phone' => '987654321',
                'role' => 'Arsenalero',
                'is_principal' => 1,
                'surgeon_id' => $surgeon->id,
            ],
            [
                'id_number' => '4.4.4-4',
                'id_number_type' => 'RUT',
                'first_name' => 'Team VAD',
                'last_name' => 'Anestesista Four',
                'second_last_name' => '',
                'address' => 'Dirección 123',
                'phone_code' => '+56',
                'phone' => '987654321',
                'role' => 'Anestesista',
                'is_principal' => 1,
                'surgeon_id' => $surgeon->id,
            ]
        ];

        foreach ($surgeon_teams as $st) {
            $surgeon_team = new SurgeonTeam($st);
            $surgeon_team->save();
        }

//        $schedules_days = [
//            [
//                'start_time' => '10:30:00',
//                'end_time' => '14:00:00',
//                'day_of_week' => 1,
//                'pavilion_id' => 1,
//                'surgeon_id' => $surgeon->id,
//            ],
//            [
//                'start_time' => '15:00:00',
//                'end_time' => '18:00:00',
//                'day_of_week' => 2,
//                'pavilion_id' => 1,
//                'surgeon_id' => $surgeon->id,
//            ],
//            [
//                'start_time' => '10:30:00',
//                'end_time' => '14:00:00',
//                'day_of_week' => 5,
//                'pavilion_id' => 2,
//                'surgeon_id' => $surgeon->id,
//            ],
//            [
//                'start_time' => '15:00:00',
//                'end_time' => '18:00:00',
//                'day_of_week' => 5,
//                'pavilion_id' => 2,
//                'surgeon_id' => $surgeon->id,
//            ],
//
//        ];
//        DB::table('surgeon_blocks')->insert($schedules_days);

        $surgeon = new Surgeon([
            'id_number' => '11.111.111-1',
            'is_block' => true,
            'id_number_type' => 'RUT',
            'first_name' => 'Claudia',
            'last_name' => 'Diaz',
            'second_last_name' => '',
            'address' => 'Direccion generica',
            'phone_code' => '+56',
            'phone' => '921111111',
            'medical_consultation_address' => 'Medical Dirección 123',
            'medical_consultation_phone_code' => '+56',
            'medical_consultation_phone' => '981516307',
            'email' => 'claudia.diaz@clinicahuinganal.cl',
            'password' => bcrypt('huinganal2022'),
        ]);#1142 - INSERT, DELETE command denied to user 'pma'@'localhost' for table 'pma__recent'
        $surgeon->save();

//        $schedules_days = [
//            [
//                'start_time' => '10:30:00',
//                'end_time' => '14:00:00',
//                'day_of_week' => 1,
//                'pavilion_id' => 1,
//                'surgeon_id' => $surgeon->id,
//            ],
//            [
//                'start_time' => '15:00:00',
//                'end_time' => '18:00:00',
//                'day_of_week' => 2,
//                'pavilion_id' => 1,
//                'surgeon_id' => $surgeon->id,
//            ],
//            [
//                'start_time' => '10:30:00',
//                'end_time' => '14:00:00',
//                'day_of_week' => 5,
//                'pavilion_id' => 2,
//                'surgeon_id' => $surgeon->id,
//            ],
//            [
//                'start_time' => '15:00:00',
//                'end_time' => '18:00:00',
//                'day_of_week' => 5,
//                'pavilion_id' => 2,
//                'surgeon_id' => $surgeon->id,
//            ],
//
//        ];
//        DB::table('surgeon_blocks')->insert($schedules_days);

        $rooms = array (
            0 => array (
                'type' => 'SHARED',
                'code' => 'ROOM-01',
                'price' => '110000',
                'price_extra_night' => '300000'
            ),
            1 => array (
               'type' => 'INDIVIDUAL',
               'code' => 'ROOM-02',
               'price' => '260000',
               'price_extra_night' => '410000'
            ),
         );

        foreach ($rooms as $object){
           $room_object = new Room($object);
           $room_object->save();
        }

        $procedures = array (
            0 =>
                array (
                    'code' => '1001',
                    'name' => 'Blefaroplastía inferior bilateral con anestesia general',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '700000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            1 =>
                array (
                    'code' => '1002',
                    'name' => 'Blefaroplastía superior bilateral con anestesia general',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '700000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            2 =>
                array (
                    'code' => '10031',
                    'name' => 'Blefaroplastía 4 parpados bilateral con anestesia general',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '950000',
                    'price_anesthetist' => '350000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            3 =>
                array (
                    'code' => '1004',
                    'name' => 'Lifting completo',
                    //'time' => '4,5',
                    'time_block' => '4:30:00',
                    'price_base' => '',
                    'price_anesthetist' => '600000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '1',
                ),
            4 =>
                array (
                    'code' => '1005',
                    'name' => 'Minilifting',
                    //'time' => '3',
                    'time_block' => '3:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '450000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '1',
                ),
            5 =>
                array (
                    'code' => '1006',
                    'name' => 'Lifting Cuello',
                    //'time' => '3,5',
                    'time_block' => '3:30:00',
                    'price_base' => '950000',
                    'price_anesthetist' => '450000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            6 =>
                array (
                    'code' => '1007',
                    'name' => 'Implante mentón',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '650000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            7 =>
                array (
                    'code' => '1008',
                    'name' => 'Rinoplastía',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '950000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            8 =>
                array (
                    'code' => '1009',
                    'name' => 'Rinoseptoplastía',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '1100000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            9 =>
                array (
                    'code' => '1010',
                    'name' => 'Otoplastía',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '600000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            10 =>
                array (
                    'code' => '1011',
                    'name' => 'Bolas Bichat',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '600000',
                    'price_anesthetist' => '250000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            11 =>
                array (
                    'code' => '1012',
                    'name' => 'Lipoinyección Facial',
                    //'time' => '1',
                    'time_block' => '1:00:00',
                    'price_base' => '600000',
                    'price_anesthetist' => '250000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '1',
                ),
            12 =>
                array (
                    'code' => '2001',
                    'name' => 'Abdominoplastía',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '',
                    'price_anesthetist' => '400000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '2',
                ),
            13 =>
                array (
                    'code' => '2002',
                    'name' => 'Abdominoplastía Flor de Lis',
                    //'time' => '3',
                    'time_block' => '3:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '450000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '2',
                ),
            14 =>
                array (
                    'code' => '2003',
                    'name' => 'Abdominoplastía Circunferencial',
                    //'time' => '4',
                    'time_block' => '4:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '550000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '2',
                ),
            15 =>
                array (
                    'code' => '2004',
                    'name' => 'Miniabdominoplastía',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '1150000',
                    'price_anesthetist' => '400000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '2',
                ),
            16 =>
                array (
                    'code' => '2005',
                    'name' => 'Resección cicatriz abdominal',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '800000',
                    'price_anesthetist' => '250000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            17 =>
                array (
                    'code' => '2006',
                    'name' => 'Corrección cicatriz',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '650000',
                    'price_anesthetist' => '250000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            18 =>
                array (
                    'code' => '2007',
                    'name' => 'Ginecomastía (4)',
                    //'time' => '3',
                    'time_block' => '3:00:00',
                    'price_base' => '1100000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            19 =>
                array (
                    'code' => '2008',
                    'name' => 'Implante Glúteo',
                    //'time' => '4',
                    'time_block' => '4:00:00',
                    'price_base' => '1000000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '2',
                ),
            20 =>
                array (
                    'code' => '2009',
                    'name' => 'Retiro Implante Glúteo',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '750000',
                    'price_anesthetist' => '250000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            21 =>
                array (
                    'code' => '2010',
                    'name' => 'Lipectomía y/o Lifting de Muslos',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '1100000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            22 =>
                array (
                    'code' => '2011',
                    'name' => 'Lipectomía y/o Lifting de Brazos (Braqueoplastía)',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '950000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            23 =>
                array (
                    'code' => '2012',
                    'name' => 'Implante Pantorrilla',
                    //'time' => '3,5',
                    'time_block' => '3:30:00',
                    'price_base' => '900000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '2',
                ),
            24 =>
                array (
                    'code' => '2013',
                    'name' => 'Retiro Implante Pantorrilla',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '750000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            25 =>
                array (
                    'code' => '2014',
                    'name' => 'Hernia Umbilical en Abdominoplastía',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '390000',
                    'price_anesthetist' => '150000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            26 =>
                array (
                    'code' => '2015',
                    'name' => 'Hernia Umbilical',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '950000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            27 =>
                array (
                    'code' => '2016',
                    'name' => 'Hernia Inguinal',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '950000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            28 =>
                array (
                    'code' => '2017',
                    'name' => 'Lipoinyección Grasa Glútea en Lipoaspiración',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '200000',
                    'price_anesthetist' => '0',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '2',
                ),
            29 =>
                array (
                    'code' => '3001',
                    'name' => 'Liposucción Menor',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '800000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '3',
                ),
            30 =>
                array (
                    'code' => '3002',
                    'name' => 'Liposucción Mediana',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '1000000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '3',
                ),
            31 =>
                array (
                    'code' => '3003',
                    'name' => 'Liposucción Mayor',
                    //'time' => '3,5',
                    'time_block' => '3:30:00',
                    'price_base' => '1200000',
                    'price_anesthetist' => '425000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '3',
                ),
            32 =>
                array (
                    'code' => '3004',
                    'name' => 'Liposucción de Papada o axila o rodillas (cirugía única)',
                    //'time' => '1',
                    'time_block' => '1:00:00',
                    'price_base' => '700000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '3',
                ),
            33 =>
                array (
                    'code' => '3005',
                    'name' => 'Liposucción de Muslos (cirugía única)',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '800000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '3',
                ),
            34 =>
                array (
                    'code' => '3006',
                    'name' => 'Liposucción de Brazos (cirugía única)',
                    //'time' => '1,5',
                    'time_block' => '1:30:00',
                    'price_base' => '750000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '3',
                ),
            35 =>
                array (
                    'code' => '4001',
                    'name' => 'Implante de prótesis mamarias',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '900000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '4',
                ),
            36 =>
                array (
                    'code' => '4002',
                    'name' => 'Pexia mamaria (2) (4)',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '1100000',
                    'price_anesthetist' => '375000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '4',
                ),
            37 =>
                array (
                    'code' => '4003',
                    'name' => 'Reducción mamaria (4)',
                    //'time' => '3',
                    'time_block' => '3:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '450000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '4',
                ),
            38 =>
                array (
                    'code' => '4004',
                    'name' => 'Recambio de prótesis mamarias (4)',
                    //'time' => '2,5',
                    'time_block' => '2:30:00',
                    'price_base' => '900000',
                    'price_anesthetist' => '300000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '4',
                ),
            39 =>
                array (
                    'code' => '4005',
                    'name' => 'Retiro de prótesis mamaria',
                    //'time' => '2',
                    'time_block' => '2:00:00',
                    'price_base' => '800000',
                    'price_anesthetist' => '250000',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '4',
                ),
            40 =>
                array (
                    'code' => '50012',
                    'name' => 'Abdominoplastía + Liposucción Menor',
                    //'time' => '4',
                    'time_block' => '4:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '450000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '5',
                ),
            41 =>
                array (
                    'code' => '50022',
                    'name' => 'Abdominoplastía + Liposucción Mediana',
                    //'time' => '5',
                    'time_block' => '5:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '550000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '5',
                ),
            42 =>
                array (
                    'code' => '50032',
                    'name' => 'Abdominoplastía + Liposucción Mayor',
                    //'time' => '6',
                    'time_block' => '6:00:00',
                    'price_base' => '',
                    'price_anesthetist' => '650000',
                    'is_hospitalized'=> true,
                    'procedure_category_id' => '5',
                ),
            43 =>
                array (
                    'code' => '6001',
                    'name' => 'Nevus o Lunares (4)',
                    //'time' => '1',
                    'time_block' => '1:00:00',
                    'price_base' => '300000',
                    'price_anesthetist' => '0',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '6',
                ),
            44 =>
                array (
                    'code' => '6002',
                    'name' => 'Segundo día de hospitalización',
                    //'time' => '24',
                    'time_block' => '0:00:00',
                    'price_base' => '300000',
                    'price_anesthetist' => '0',
                    'is_hospitalized'=> false,
                    'procedure_category_id' => '6',
                ),
        );

//        foreach ($procedures as $procedure) {
//            if (is_numeric($procedure["price_base"]) && $procedure["price_base"] != "") {
//                $procedure["price_base"] = intval($procedure["price_base"]);
//            }else{
//                $procedure["price_base"] = null;
//            }
//
//            /*if (is_numeric($procedure["price_individual_room"]) && $procedure["price_individual_room"] != "") {
//                $procedure["price_individual_room"] = intval($procedure["price_individual_room"]);
//            }else{
//                $procedure["price_individual_room"] = null;
//            }
//
//            if (is_numeric($surgery["price_shared_room"]) && $surgery["price_shared_room"] != "") {
//                $surgery["price_shared_room"] = intval($surgery["price_shared_room"]);
//            }else{
//                $surgery["price_shared_room"] = null;
//            }
//            if (is_numeric($surgery["price_anesthetist"]) && $surgery["price_anesthetist"] != "") {
//                $surgery["price_anesthetist"] = intval($surgery["price_anesthetist"]);
//            }else{
//                $surgery["price_anesthetist"] = null;
//            }*/
//            $procedure_object = new Procedure($procedure);
//            $procedure_object->save();
//        }

        $surgeries = array (
            0 =>
                array (
                    'code' => '1001',
                    'iso' => 'ISO-1001',
                    'name' => 'Blefaroplastía inferior bilateral con anestesia general'
                ),
            1 =>
                array (
                    'code' => '1002',
                    'iso' => 'ISO-1002',
                    'name' => 'Blefaroplastía superior bilateral con anestesia general'
                ),
            2 =>
                array (
                    'code' => '1003',
                    'iso' => 'ISO-1003',
                    'name' => 'Blefaroplastía 4 parpados bilateral con anestesia general',
                ),
            3 =>
                array (
                    'code' => '1004',
                    'iso' => 'ISO-1004',
                    'name' => 'Lifting completo'
                ),
            4 =>
                array (
                    'code' => '1005',
                    'iso' => 'ISO-1005',
                    'name' => 'Minilifting'
                ),
            5 =>
                array (
                    'code' => '1006',
                    'iso' => 'ISO-1006',
                    'name' => 'Lifting Cuello'
                ),
            6 =>
                array (
                    'code' => '1007',
                    'iso' => 'ISO-1007',
                    'name' => 'Implante mentón'
                ),
            7 =>
                array (
                    'code' => '1008',
                    'iso' => 'ISO-1008',
                    'name' => 'Rinoplastía'
                ),
            8 =>
                array (
                    'code' => '1009',
                    'iso' => 'ISO-1009',
                    'name' => 'Rinoseptoplastía'
                ),
            9 =>
                array (
                    'code' => '1010',
                    'iso' => 'ISO-1010',
                    'name' => 'Otoplastía'
                ),
            10 =>
                array (
                    'code' => '1011',
                    'iso' => 'ISO-1011',
                    'name' => 'Bolas Bichat'
                ),
            11 =>
                array (
                    'code' => '1012',
                    'iso' => 'ISO-1012',
                    'name' => 'Lipoinyección Facial'
                ),
            12 =>
                array (
                    'code' => '2001',
                    'iso' => 'ISO-2001',
                    'name' => 'Abdominoplastía'
                ),
            13 =>
                array (
                    'code' => '2002',
                    'iso' => 'ISO-2002',
                    'name' => 'Abdominoplastía Flor de Lis'
                ),
            14 =>
                array (
                    'code' => '2003',
                    'iso' => 'ISO-2003',
                    'name' => 'Abdominoplastía Circunferencial'
                ),
            15 =>
                array (
                    'code' => '2004',
                    'iso' => 'ISO-2004',
                    'name' => 'Miniabdominoplastía'
                ),
            16 =>
                array (
                    'code' => '2005',
                    'iso' => 'ISO-2005',
                    'name' => 'Resección cicatriz abdominal'
                ),
            17 =>
                array (
                    'code' => '2006',
                    'iso' => 'ISO-2006',
                    'name' => 'Corrección cicatriz'
                ),
            18 =>
                array (
                    'code' => '2007',
                    'iso' => 'ISO-2007',
                    'name' => 'Ginecomastía (4)'
                ),
            19 =>
                array (
                    'code' => '2008',
                    'iso' => 'ISO-2008',
                    'name' => 'Implante Glúteo'
                ),
            20 =>
                array (
                    'code' => '2009',
                    'iso' => 'ISO-2009',
                    'name' => 'Retiro Implante Glúteo'
                ),
            21 =>
                array (
                    'code' => '2010',
                    'iso' => 'ISO-2010',
                    'name' => 'Lipectomía y/o Lifting de Muslos'
                ),
            22 =>
                array (
                    'code' => '2011',
                    'iso' => 'ISO-2011',
                    'name' => 'Lipectomía y/o Lifting de Brazos (Braqueoplastía)'
                ),
            23 =>
                array (
                    'code' => '2012',
                    'iso' => 'ISO-2012',
                    'name' => 'Implante Pantorrilla'
                ),
            24 =>
                array (
                    'code' => '2013',
                    'iso' => 'ISO-2013',
                    'name' => 'Retiro Implante Pantorrilla'
                ),
            25 =>
                array (
                    'code' => '2014',
                    'iso' => 'ISO-2014',
                    'name' => 'Hernia Umbilical en Abdominoplastía'
                ),
            26 =>
                array (
                    'code' => '2015',
                    'iso' => 'ISO-2015',
                    'name' => 'Hernia Umbilical',
                ),
            27 =>
                array (
                    'code' => '2016',
                    'iso' => 'ISO-2016',
                    'name' => 'Hernia Inguinal'
                ),
            28 =>
                array (
                    'code' => '2017',
                    'iso' => 'ISO-2017',
                    'name' => 'Lipoinyección Grasa Glútea en Lipoaspiración'
                ),
            29 =>
                array (
                    'code' => '3001',
                    'iso' => 'ISO-3001',
                    'name' => 'Liposucción Menor'
                ),
            30 =>
                array (
                    'code' => '3002',
                    'iso' => 'ISO-3002',
                    'name' => 'Liposucción Mediana'
                ),
            31 =>
                array (
                    'code' => '3003',
                    'iso' => 'ISO-3003',
                    'name' => 'Liposucción Mayor'
                ),
            32 =>
                array (
                    'code' => '3004',
                    'iso' => 'ISO-3004',
                    'name' => 'Liposucción de Papada o axila o rodillas (cirugía única)'
                ),
            33 =>
                array (
                    'code' => '3005',
                    'iso' => 'ISO-3005',
                    'name' => 'Liposucción de Muslos (cirugía única)'
                ),
            34 =>
                array (
                    'code' => '3006',
                    'iso' => 'ISO-3006',
                    'name' => 'Liposucción de Brazos (cirugía única)'
                ),
            35 =>
                array (
                    'code' => '4001',
                    'iso' => 'ISO-4001',
                    'name' => 'Implante de prótesis mamarias'
                ),
            36 =>
                array (
                    'code' => '4002',
                    'iso' => 'ISO-4002',
                    'name' => 'Pexia mamaria (2) (4)'
                ),
            37 =>
                array (
                    'code' => '4003',
                    'iso' => 'ISO-4003',
                    'name' => 'Reducción mamaria (4)'
                ),
            38 =>
                array (
                    'code' => '4004',
                    'iso' => 'ISO-4004',
                    'name' => 'Recambio de prótesis mamarias (4)'
                ),
            39 =>
                array (
                    'code' => '4005',
                    'iso' => 'ISO-4005',
                    'name' => 'Retiro de prótesis mamaria'
                ),
        );

//        foreach ($surgeries as $surgery) {
//
//            $surgery_object = new Surgery($surgery);
//            $surgery_object->save();
//        }

        //$procedure_sync = new Procedure();
        //$procedure_sync->surgeries()->sync([1=> ['procedure_id' => 459,'surgery_id' => 13], 2=> ['procedure_id' => 459,'surgery_id' => 30]]);
        $procedure_sync = new Procedure();
//        $procedure_sync->surgeries()->sync([1=> ['procedure_id' => 459,'surgery_id' => 13], 2=> ['procedure_id' => 459,'surgery_id' => 30]]);


//        $pavilion_reservation = new PavilionReservation([
//            'surgery_request_date' => '2021-10-21 16:00:00',
//            'surgery_start_date' => '2021-10-22 14:00:00',
//            'surgery_end_date' => '2021-10-22 17:30:00',
//            'surgery_id' => 1,
//            'surgery_code' => 'ABC',
//            'surgery_iso' => 'ABC',
//            'surgery_name' => 'Cirugía Ejemplo',
//            'surgery_time_block' => '01:30:00',
//            'surgery_price_base' => '450000',
//            'surgery_price_individual_room' => '50000',
//            'surgery_price_shared_room' => '60000',
//            'surgery_price_anesthetist' => '30000',
//            'reservation_status' => 'ACCEPTED',
//            'pavilion_id' => $pavilion->id,
//        ]);
//
//        $pavilion_reservation->save();
//
//        $pavilion_reservation = new PavilionReservation([
//            'surgery_request_date' => '2021-10-20 15:00:00',
//            'surgery_start_date' => '2021-10-21 16:00:00',
//            'surgery_end_date' => '2021-10-21 17:30:00',
//            'surgery_id' => 1,
//            'surgery_code' => 'ABC',
//            'surgery_iso' => 'ABC',
//            'surgery_name' => 'Cirugía Ejemplo',
//            'surgery_time_block' => '01:30:00',
//            'surgery_price_base' => '450000',
//            'surgery_price_individual_room' => '50000',
//            'surgery_price_shared_room' => '60000',
//            'surgery_price_anesthetist' => '30000',
//            'reservation_status' => 'ACCEPTED',
//            'pavilion_id' => $pavilion->id,
//        ]);
//
//        $pavilion_reservation->save();

    }
}
