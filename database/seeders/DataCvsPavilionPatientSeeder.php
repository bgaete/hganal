<?php

namespace Database\Seeders;
use App\Models\Patient;
use App\Models\PatientReception;
use App\Models\PavilionReservation;
use App\Models\Procedure;
use App\Models\Surgery;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;


class DataCvsPavilionPatientSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $file = fopen(database_path('seeders/data-patient-procedure.csv'), 'r');
        $data = [];
        $i = 0;
        while (($line = fgets($file)) !== false) {
            if ($i != 0) {
                $row = str_getcsv($line, ',', '"');
                foreach ($row as &$value) {
                    if ($value === '') {
                        $value = null;
                    }
                }
                $data[] = $row;
            }
            $i++;
        }
        fclose($file);
        $index = 0;
        foreach ($data as $row) {
            if(count($row) < 5){
                continue;
            }
            try {
                $name_parts = explode(' ', $row[2]);
                $first_name_patient = $name_parts[0];
                $last_name_patient = isset($name_parts[2]) ? $name_parts[1] : '';
                $second_last_name_patient = isset($name_parts[2]) ? implode(' ', array_slice($name_parts, 2)) : '';
                $patient = Patient::firstOrCreate([
                    'id_number' => $row[3],
                ], [
                    'id_number_type' => strpos($row[3], "PASS") ? "PASSPORT" : "RUT" ,
                    'first_name' => $first_name_patient,
                    'last_name' => $last_name_patient,
                    'second_last_name' => $second_last_name_patient,
                    'email' => $row[5],
                    'address' => $row[6],
                    'phone' =>  explode(' ',$row[4])[0],
                    'contact_name' => $row[7],
                    'contact_phone' =>  explode(' ',$row[8])[0],
                ]);
                $date_real = $row[0];
                $date_reservation = $row[1];
                $obs = $row[15];
                $procedure = $row[11];

                if($date_real && $date_reservation && $procedure){
                    $hrsNumber = 0;
                    if (preg_match('/HRS\s+(\d+)/i', $obs, $matches)) {
                        $hrsNumber = $matches[1];
                    }
                    $is_hospitalized = 0;
                    $hospitalized_days = 0;
                    if (strpos($obs, "HOSP") !== false) {
                        $is_hospitalized = 1;
                        $hospitalized_days = 1;
                    }
                    $pavilion_reservation = new PavilionReservation();
                    $pavilion_reservation->patient_id = $patient->id;
                    $pavilion_reservation->request_date = Carbon::createFromFormat('d/m/Y H:i', $date_real)->format('Y-m-d H:i');
                    $pavilion_reservation->start_date = Carbon::createFromFormat('d/m/Y H:i', $date_real)->format('Y-m-d H:i');
                    $pavilion_reservation->end_date = Carbon::createFromFormat('d/m/Y H:i', $date_real)->addHours($hrsNumber)->format('Y-m-d H:i');
                    $pavilion_reservation->start_date_request = Carbon::createFromFormat('d/m/Y H:i', $date_reservation)->format('Y-m-d H:i');
                    $pavilion_reservation->end_date_request = Carbon::createFromFormat('d/m/Y H:i', $date_reservation)->addHours($hrsNumber)->format('Y-m-d H:i');
                    $pavilion_reservation->is_hospitalized = $is_hospitalized;
                    $pavilion_reservation->hospitalized_days = $hospitalized_days;
                    $pavilion_reservation->reservation_status = "ACCEPTED";
                    $data = array(
                        array(
                            "id" => -1,
                            "code" => null,
                            "name" => $procedure,
                            "abbreviation" => null,
                            "price_supplies" => null,
                            "price_medicines" => null,
                            "price_right_to_pavilion" => null,
                            "is_active" => 1,
                            "created_at" => "2022-03-24T21:10:45.000000Z",
                            "updated_at" => "2022-03-24T21:10:45.000000Z",
                        )
                    );
                    $pavilion_reservation->surgeon_team = array();
                    $pavilion_reservation->procedures = $data;

                    $pavilion_reservation->save();

                    $inlet_temperature = $row[12];
                    $is_pcr_positive = $row[13];
                    $has_mobility_pass_enabled = $row[14];

                    $patientReception = new PatientReception();
                    $patientReception->pavilion_reservation_id = $pavilion_reservation->id;
                    $patientReception->date_admission = Carbon::createFromFormat('d/m/Y H:i', $date_real)->format('Y-m-d H:i');
                    $patientReception->inlet_temperature = floatval($inlet_temperature);
                    $patientReception->is_pcr_positive = $is_pcr_positive == 'NEGATIVO' ? 0 : 1;
                    $patientReception->has_mobility_pass_enabled = $has_mobility_pass_enabled == 'SI' ? 1 : 0;
                    $patientReception->save();
                }

                $index++;
            } catch (\Exception $e) {
                dd($row, $index,$pavilion_reservation ,$e->getMessage());
            }

        }
    }
}
