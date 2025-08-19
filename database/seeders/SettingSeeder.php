<?php

namespace Database\Seeders;
use App\Models\Setting;
use App\Models\SurgeonTeam;
use Illuminate\Database\Seeder;


class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Setting::truncate();

        Setting::insert([
            [
                'group' => 'CALCULE',
                'key' => 'EXTRA_TIME',
                'value' => '150000',
                'description' => 'Tiempo que se cobra si el medico si se sobre pasa del tiempo reglamentario para la cirugía.',
                'is_editable' => 1

            ],
            [
                'group' => 'CALCULE',
                'key' => 'HOSPITALIZATION_NIGHT_SHARED',
                'value' => '260000',
                'description' => 'Valor que se le suma al precio base del procedimiento para obtener el precio de la hospitalización compartida una noche.',
                'is_editable' => 0
            ],
            [
                'group' => 'CALCULE',
                'key' => 'HOSPITALIZATION_NIGHT_INDIVIDUAL',
                'value' => '410000',
                'description' => 'Valor que se le suma al precio base del procedimiento para obtener el precio de la hospitalización individual una noche.',
                'is_editable' => 0

            ],
            [
                'group' => 'CALCULE',
                'key' => 'HOSPITALIZATION_AMBULATORY',
                'value' => '150000',
                'description' =>'Valor que se le suma al precio base del procedimiento para obtener el precio hospitalización ambulatoria.',
                'is_editable' => 0

            ],
            [
                'group' => 'CALCULE',
                'key' => 'PERCENTAGE_PROCEDURE',
                'value' => '50',
                'description' =>'Porcentaje que se cobra a partir de la segunda cirugía.',
                'is_editable' => 1

            ],
            [
                'group' => 'CALCULE',
                'key' => 'PERCENTAGE_ANESTHETIST',
                'value' => '30',
                'description' =>'Porcentaje que se cobra a partir de la segunda cirugía.',
                'is_editable' => 1

            ],
            [
                'group' => 'CALCULE',
                'key' => 'OVERTIME_ANESTHETIST',
                'value' => '50000',
                'description' =>'Precio por hora extra de anestesista.',
                'is_editable' => 1

            ],
            [
                'group' => 'CALCULE',
                'key' => 'PRICE_CLINICAL_SAMPLES',
                'value' => '60000',
                'description' =>'Precio por muestra clínica.',
                'is_editable' => 1

            ],
        ]);
    }
}
