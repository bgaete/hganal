<?php

namespace Core\Shared\Logic;

use App\Models\Pavilion;
use App\Models\PavilionReservation;
use Carbon\Carbon;

final class SurgicalTable
{
    public function getByDate($date)
    {
        $pavilions = Pavilion::all();

        $surgeries = PavilionReservation::with(['pavilion', 'patient', 'surgeon','patient_reception.patient_reception_exams'])
            ->where('reservation_status', 'ACCEPTED')
            ->whereDate('start_date', $date)
            ->whereNotNull('pavilion_id')
            ->orderBy('pavilion_id', 'asc')
            ->orderBy('start_date', 'asc')
            ->get();

        $data = [];

        foreach ($pavilions as $pavilion) {
            $data[$pavilion->id] = $surgeries->where('pavilion_id', $pavilion->id)->map(function ($surgery) {
                return $this->mapSurgery($surgery);
            });
        }
        return $data;
    }

    private function mapSurgery($surgery)
    {
        return [
            'date' => Carbon::parse($surgery->start_date)->format('d-m-Y'),
            'time' => Carbon::parse($surgery->start_date)->format('H:i:s'),
            'surgery_type' => $surgery->is_hospitalized ? 'HOS' : 'AMB',
            'room_name' => $surgery->room_name,
            'time_box' => $this->diffTime(Carbon::parse($surgery->start_date), Carbon::parse($surgery->end_date)),
            'patient_id_number' => $surgery->patient->id_number,
            'patient_phone' => $surgery->patient->phone_code . $surgery->patient->phone,
            'patient_full_name' => $surgery->patient->full_name,
            'procedures' => $surgery->procedures,
            'surgeon_full_name' => $surgery->surgeon->full_name,
            'anesthetist_full_name' => '',
            'allergies' => $surgery->latex_allergy ? 'Al latex - ' : ' ' . $surgery->other_allergies,
            'box' => '',
            'observations' => $surgery->other_observations
        ];
    }

    public function getHeaders()
    {
        return [
            'Hora Pab',
            'Hora Ingreso',
            'DESTINO',
            'HAB',
            'T.Op (solic)',
            'RUT',
            'TELÉFONO',
            'PACIENTE',
            'CIRUGÍA',
            'NOMBRE MEDICO (DRES)',
            'ANESTESISTA (DRES)',
            'ALERGIAS',
            'CAJAS/INSUMOS',
            'OTROS'
        ];
    }

    public function totalHeaders()
    {
        return count($this->getHeaders());
    }

    private function diffTime($start, $finish)
    {
        $totalDuration = $finish->diffInSeconds($start);
        return gmdate('H:i:s', $totalDuration);
    }



//    public function getByDateOLD($date)
//    {
//        $pavilions = Pavilion::all();
//
//        $surgeries = PavilionReservation::with(['pavilion', 'patient', 'surgeon'])
//            ->where('reservation_status', 'ACCEPTED')
//            ->whereDate('start_date', $date)
//            ->orderBy('pavilion_id', 'asc')
//            ->orderBy('start_date', 'asc')
//            ->get()->toArray();
//
//        $data = [];
//
//        foreach ($pavilions as $pavilion) {
//            $data[$pavilion->id] = array_filter($surgeries, function ($surgery) use ($pavilion) {
//                return $surgery['pavilion_id'] == $pavilion->id;
//            });
//        }
//    }
}
