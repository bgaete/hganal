<?php

namespace Database\Seeders;

use App\Models\Procedure;
use App\Models\Room;
use App\Models\Setting;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProcedureSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

        DB::table('procedures')->delete();
        $procedures = [
            [
                'code' => '10011',
                'id' => 1,
                'abbreviation' => 'BLF INF',
                'name' => 'Blefaroplastia inferior bilateral con anestesia general',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '700000',
                'price_hospitalization_night_shared' => '810000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,
            ],
            [
                'code' => '10021',
                'id' => 2,
                'abbreviation' => 'BLF SUP',
                'name' => 'Blefaroplastia superior bilateral con anestesia general',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '700000',
                'price_hospitalization_night_shared' => '810000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,
            ],
            [
                'code' => '10031',
                'id' => 3,
                'abbreviation' => 'BLFX4',
                'name' => 'Blefaroplastia 4 parpados bilateral con anestesia general',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '900000',
                'price_hospitalization_night_shared' => '1010000',
                'price_anesthetist' => '350000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10042',
                'id' => 4,
                'abbreviation' => 'LFT COM',
                'name' => 'Lifting completo (cara + cuello)',
                'time_block' => '5',
                'price_hospitalization_ambulatory' => '1390000',
                'price_hospitalization_night_shared' => '1500000',
                'price_anesthetist' => '600000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10043',
                'id' => 5,
                'abbreviation' => 'LFT FAC',
                'name' => 'Lifting facial',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1090000',
                'price_hospitalization_night_shared' => '1200000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10052',
                'id' => 6,
                'abbreviation' => 'MINILFT',
                'name' => 'Minilifting',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1090000',
                'price_hospitalization_night_shared' => '1200000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10062',
                'id' => 7,
                'abbreviation' => 'LFT CUE',
                'name' => 'Lifting Cuello',
                'time_block' => '3.5',
                'price_hospitalization_ambulatory' => '1090000',
                'price_hospitalization_night_shared' => '1200000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10071',
                'id' => 8,
                'abbreviation' => 'IMP MEN',
                'name' => 'Implante mentón',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
           [
                'code' => '10072',
                'id' => 9,
                'abbreviation' => 'MTP AVC',
                'name' => 'Mentoplastia de avance',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1290000',
                'price_hospitalization_night_shared' => '1400000',
                'price_anesthetist' => '450000',
               'procedure_category_id' => 1,
               'recommended_minimum_clinical_samples' => 1,


           ],
            [
                'code' => '10081',
                'id' => 10,
                'abbreviation' => 'RINO',
                'name' => 'Rinoplastía',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '900000',
                'price_hospitalization_night_shared' => '1010000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10091',
                'id' => 11,
                'abbreviation' => 'RINOSE P',
                'name' => 'Rinoseptoplastía',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1000000',
                'price_hospitalization_night_shared' => '1110000',
                'price_anesthetist' => '400000',
                'procedure_category_id' => 1,
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '10101',
                'id' => 12,
                'abbreviation' => 'OTO',
                'name' => 'Otoplastía',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '1',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10111',
                'id' => 13,
                'abbreviation' => 'BICHAT',
                'name' => 'Bolas Bichat',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '1',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '10121',
                'id' => 14,
                'abbreviation' => 'LI FAC',
                'name' => 'Lipoinyección Facial',
                'time_block' => '1',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '1',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '20012',
                'id' => 15,
                'abbreviation' => 'ABD',
                'name' => 'Abdominoplastía',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '1550000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20022',
                'id' => 16,
                'abbreviation' => 'ABD FL',
                'name' => 'Abdominoplastía FIor de Lis',
                'time_block' => '3.5',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '1650000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20032',
                'id' => 17,
                'abbreviation' => 'ABD CIRC',
                'name' => 'Abdominoplastía Circunferencial',
                'time_block' => '45',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '2500000',
                'price_anesthetist' => '550000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20042',
                'id' => 18,
                'abbreviation' => 'MINIABD',
                'name' => 'Miniabdominoplastía',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1240000',
                'price_hospitalization_night_shared' => '1350000',
                'price_anesthetist' => '400000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20051',
                'id' => 19,
                'abbreviation' => 'RES CIC ABD',
                'name' => 'Resección cicatriz abdominal',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '1000000',
                'price_hospitalization_night_shared' => '1100000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '200ó1',
                'id' => 20,
                'abbreviation' => 'RES CIC2',
                'name' => 'Corrección cicatriz (hasta 2)',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20071',
                'id' => 21,
                'abbreviation' => 'RES CIC3',
                'name' => 'Corrección cicatriz (3 o más)',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '850000',
                'price_hospitalization_night_shared' => '960000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20081',
                'id' => 22,
                'abbreviation' => 'GNM',
                'name' => 'Ginecomastía (4)',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '1100000',
                'price_hospitalization_night_shared' => '1210000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 4,

            ],
            [
                'code' => '20091',
                'id' => 23,
                'abbreviation' => 'IG',
                'name' => 'Implante Glúteo',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1200000',
                'price_hospitalization_night_shared' => '1310000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20092',
                'id' => 24,
                'abbreviation' => 'G LTP',
                'name' => 'Gluteoplastía con implante',
                'time_block' => '3.5',
                'price_hospitalization_ambulatory' => '1500000',
                'price_hospitalization_night_shared' => '1610000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20093',
                'id' => 25,
                'abbreviation' => 'LFT G LU',
                'name' => 'Lipectomía y/o lifting Glúteo',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1100000',
                'price_hospitalization_night_shared' => '1210000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20101',
                'id' => 26,
                'abbreviation' => 'RIG',
                'name' => 'Retiro Implante Glúteo',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '1000000',
                'price_hospitalization_night_shared' => '1110000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '20111',
                'id' => 27,
                'abbreviation' => 'LFT MUS',
                'name' => 'Lipectomía y/o Lifting de Muslos',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1090000',
                'price_hospitalization_night_shared' => '1200000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20121',
                'id' => 28,
                'abbreviation' => 'LFT BRA',
                'name' => 'Lipectomía y/o Lifting de Brazos (Braqueoplastía)',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '990000',
                'price_hospitalization_night_shared' => '1100000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20131',
                'id' => 29,
                'abbreviation' => 'IP',
                'name' => 'Implante Pantorrilla',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '900000',
                'price_hospitalization_night_shared' => '1010000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '20141',
                'id' => 30,
                'abbreviation' => 'RIP',
                'name' => 'Retiro Implante Pantorrilla',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '800000',
                'price_hospitalization_night_shared' => '910000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '20151',
                'id' => 31,
                'abbreviation' => 'HR',
                'name' => 'Hernia en Abdominoplastía',
                'time_block' => '5',
                'price_hospitalization_ambulatory' => '620000',
                'price_hospitalization_night_shared' => null,
                'price_anesthetist' => '0',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '20161',
                'id' => 32,
                'abbreviation' => 'IG G',
                'name' => 'Lipoinyección Grasa en Lipoaspiración',
                'time_block' => '5',
                'price_hospitalization_ambulatory' => '200000',
                'price_hospitalization_night_shared' => null,
                'price_anesthetist' => '0',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '30011',
                'id' => 33,
                'abbreviation' => 'LP MENO R',
                'name' => 'Liposucción Menor ( - de 1 hra )',
                'time_block' => '1',
                'price_hospitalization_ambulatory' => '900000',
                'price_hospitalization_night_shared' => '1110000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '3',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '30021',
                'id' => 34,
                'abbreviation' => 'LP MEDIANA',
                'name' => 'Liposucción Mediana (- de 3 hrs)',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1100000',
                'price_hospitalization_night_shared' => '1210000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => '3',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '30032',
                'id' => 35,
                'abbreviation' => 'LP MAYO R',
                'name' => 'Liposucción Mayor (+ de 3hrs)',
                'time_block' => '3.5',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '1400000',
                'price_anesthetist' => '425000',
                'procedure_category_id' => '3',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '30041',
                'id' => 36,
                'abbreviation' => 'LP PAP',
                'name' => 'Liposucción de Papada o axila o rodillas (cirugía única)',
                'time_block' => '1',
                'price_hospitalization_ambulatory' => '700000',
                'price_hospitalization_night_shared' => '810000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '3',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '30051',
                'id' => 37,
                'abbreviation' => 'LP MUS',
                'name' => 'Liposucción de Muslos (cirugia única)',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '800000',
                'price_hospitalization_night_shared' => '910000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '3',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '30061',
                'id' => 38,
                'abbreviation' => 'LP BRA',
                'name' => 'Liposucción de Brazos (cirugía única)',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '750000',
                'price_hospitalization_night_shared' => '860000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '3',
                'recommended_minimum_clinical_samples' => 1,


            ],
            [
                'code' => '40011',
                'id' => 39,
                'abbreviation' => 'IM',
                'name' => 'Implante de prótesis mamarias',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '890000',
                'price_hospitalization_night_shared' => '1000000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 4,


            ],
            [
                'code' => '40021',
                'id' => 40,
                'abbreviation' => 'PX',
                'name' => 'Pexia mamaria con o sin implantes',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1100000',
                'price_hospitalization_night_shared' => '1210000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 4,


            ],
            [
                'code' => '40042',
                'id' => 41,
                'abbreviation' => 'RM',
                'name' => 'Reducción mamaria (4)',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1290000',
                'price_hospitalization_night_shared' => '1400000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 4,


            ],
            [
                'code' => '40051',
                'id' => 42,
                'abbreviation' => 'RIM',
                'name' => 'Recambio de prótesis mamarias (4)',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1000000',
                'price_hospitalization_night_shared' => '1110000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 4,

            ],
            [
                'code' => '40061',
                'id' => 43,
                'abbreviation' => 'RET IM',
                'name' => 'Retiro de prótesis mamaria',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '800000',
                'price_hospitalization_night_shared' => '910000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 4,

            ],
            [
                'code' => '20012',
                'id' => 44,
                'abbreviation' => 'ABD + LP MENOR',
                'name' => 'Abdominoplastía + Liposucción Menor',
                'time_block' => '3.5',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '1650000',
                'price_anesthetist' => '450000',
                'procedure_category_id' => '5',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20022',
                'id' => 45,
                'abbreviation' => 'ABD + LP MEDIA',
                'name' => 'Abdominoplastía + Liposucción Mediana',
                'time_block' => '5',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '2000000',
                'price_anesthetist' => '525000',
                'procedure_category_id' => '5',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20032',
                'id' => 46,
                'abbreviation' => 'ABD + LP MAYOR',
                'name' => 'Abdominoplastía + Liposucción Mayor',
                'time_block' => '6',
                'price_hospitalization_ambulatory' => null,
                'price_hospitalization_night_shared' => '2250000',
                'price_anesthetist' => '600000',
                'procedure_category_id' => '5',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '60011',
                'id' => 47,
                'abbreviation' => 'PROC 1 HR',
                'name' => 'Procedimiento menor  (1 hora)',
                'time_block' => '1',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => null,
                'price_anesthetist' => '250000',
                'procedure_category_id' => '6',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '60012',
                'id' => 48,
                'abbreviation' => 'PROC 1.5 HR',
                'name' => 'Procedimiento menor  (1,5 hora)',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '800000',
                'price_hospitalization_night_shared' => '910000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '6',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '60013',
                'id' => 49,
                'abbreviation' => 'PROC 2 H R',
                'name' => 'Procedimiento menor  ( 2 horas )',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '1000000',
                'price_hospitalization_night_shared' => '1110000',
                'price_anesthetist' => '375000',
                'procedure_category_id' => '6',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '60014',
                'id' => 50,
                'abbreviation' => 'CLGS',
                'name' => 'Colgajo simple',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '900000',
                'price_hospitalization_night_shared' => '1010000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '6',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '60015',
                'id' => 51,
                'abbreviation' => 'CLG C',
                'name' => 'Colgajo complejo o musculocutáneo',
                'time_block' => '2.5',
                'price_hospitalization_ambulatory' => '1100000',
                'price_hospitalization_night_shared' => '1210000',
                'price_anesthetist' => '350000',
                'procedure_category_id' => '6',
                'recommended_minimum_clinical_samples' => 1,

            ],


            [
                'code' => '40010',
                'id' => 52,
                'abbreviation' => 'IM UNI',
                'name' => '	Implante de prótesis mamarias unilateral',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '40020',
                'id' => 53,
                'abbreviation' => 'PX UNI',
                'name' => 'Pexia mamaria con o sin implantes unilateral',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '700000',
                'price_hospitalization_night_shared' => '810000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '40040',
                'id' => 54,
                'abbreviation' => 'Reducción mamaria unilateral',
                'name' => 'Colgajo complejo o musculocutáneo',
                'time_block' => '2',
                'price_hospitalization_ambulatory' => '800000',
                'price_hospitalization_night_shared' => '910000',
                'price_anesthetist' => '300000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '40050',
                'id' => 55,
                'abbreviation' => 'RIM UNI',
                'name' => 'Recambio de prótesis mamaria unilateral',
                'time_block' => '1.5',
                'price_hospitalization_ambulatory' => '680000',
                'price_hospitalization_night_shared' => '790000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '40060',
                'id' => 56,
                'abbreviation' => 'RT IM UNI',
                'name' => 'Retiro de prótesis mamaria',
                'time_block' => '1',
                'price_hospitalization_ambulatory' => '650000',
                'price_hospitalization_night_shared' => '760000',
                'price_anesthetist' => '250000',
                'procedure_category_id' => '4',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20102',
                'id' => 57,
                'abbreviation' => 'RCIG',
                'name' => 'Recambio implante glúteo',
                'time_block' => '3',
                'price_hospitalization_ambulatory' => '1300000',
                'price_hospitalization_night_shared' => '1410000',
                'price_anesthetist' => '400000',
                'procedure_category_id' => '2',
                'recommended_minimum_clinical_samples' => 1,

            ],
            [
                'code' => '20152',
                'id' => 58,
                'abbreviation' => 'HR V',
                'name' => 'Hernia (con otras cirugías, no única)',
                'time_block' => '1',
                'price_hospitalization_ambulatory' => '1040000',
                'price_hospitalization_night_shared' => null,
                'price_anesthetist' => '250000',
                'procedure_category_id' => '6',
                'recommended_minimum_clinical_samples' => 1,

            ],

        ];

        $ambulatory = Setting::where('key','HOSPITALIZATION_AMBULATORY')->get()->first();
        foreach ($procedures as $procedure) {
            $time_box = Carbon::now()->startOfDay()->addMinutes(floatval($procedure['time_block'])*60)->format('H:i:s');
            $price_night_shared = $procedure['price_hospitalization_night_shared'];
            Procedure::create(array_merge($procedure, [
                'price_base' => $procedure['price_hospitalization_ambulatory'] - intval($ambulatory->value), 'time_block' => $time_box,
                'price_hospitalization_night_individual' => $price_night_shared == 0 || $price_night_shared == null ? null : $price_night_shared + 150000]));
        }

    }
}
