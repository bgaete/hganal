<?php

namespace Core\PavilionReservation\Infrastructure\Repositories;

use App\Models\Patient;
use App\Models\Pavilion;
use App\Models\PavilionReservation;
use Core\PavilionReservation\Domain\Entities\PatientEntity;
use Core\PavilionReservation\Domain\Entities\PavilionReservationEntity;
use Core\PavilionReservation\Domain\Interfaces\PavilionReservationInterface;
use Core\PavilionReservation\Infrastructure\Repositories\Eloquent\EloquentPavilionReservation;
use Carbon\Carbon;
use Carbon\CarbonPeriod;
use App\Http\TempLogic\SchedulesApp;
use Illuminate\Support\Facades\Log;

class EloquentPavilionReservationRepository implements PavilionReservationInterface
{

    private $eloquent;

    public function __construct()
    {
        $this->eloquent = new EloquentPavilionReservation();
    }

    public function findPatientByIdNumber(string $id_number): ?PatientEntity
    {
        $patient = Patient::where('id_number', $id_number)->first();


        if(!$patient){
            return null;
        }
        $dateBirt= Carbon::parse($patient->birthdate);

        $age =  $dateBirt->diff(Carbon::now())->format('%y');



        return new PatientEntity(
            $patient->id,
            $patient->id_number,
            $patient->id_number_type,
            $patient->first_name,
            $patient->last_name,
            $patient->second_last_name,
            $patient->email,
            $patient->address,
            $patient->phone_code,
            $patient->phone,
            $patient->contact_name,
            $patient->contact_phone_code,
            $patient->contact_phone,
            $patient->birthdate,
            $age,
            $patient->allergies
        );
    }

    public function findSurgeonTeamBySurgeonId(int $id_number):array
    {
        $response = $this->eloquent->findSurgeonTeamBySurgeonId($id_number);
        return $response;
    }

    public function getByIsActive(): array
    {
        $response = $this->eloquent->getByIsActive();
        return $response;

    }

    public function getPavilionSchedulesWeekly(int $surgeon_id, string $date):array
    {
        $response = $this->eloquent->getPavilionSchedulesWeekly($surgeon_id, $date);
        return $response;
    }

    public function getPavilionReservationAll():array
    {
        $pavilion_reservations = PavilionReservation::with(['pavilion.clinic', 'surgeon', 'patient','patient_reception.patient_reception_exams'])
            ->orderBy('id', 'desc')->get();

        $reservations = [];

        foreach ($pavilion_reservations as $data) {
            $reservations[] = new PavilionReservationEntity(
                $data->id,
                $data->request_date,
                $data->start_date,
                $data->end_date,
                $data->is_hospitalized,
                $data->clinical_samples_quantity,
                $data->is_block,
                $data->hospitalized_days,
                $data->room_type,
                $data->require_anesthetist_staff,
                $data->latex_allergy,
                $data->surgical_instruments,
                $data->special_clinical_supplies_equipment,
                $data->other_observations,
                $data->other_allergies,
                $data->price,
                $data->procedures,
                $data->surgeon_team,
                $data->surgeon_data,
                $data->additional_surgeon_team,
                $data->reservation_status,
                $data->reservation_status_message,
                $data->surgeon,
                $data->pavilion,
                $data->patient,
                $data->time_surgeon,
                $data->supplies,

            );
        }

        return $reservations;

    }

    public function getPavilionReservationAccepted():array
    {
        $pavilion_reservations = PavilionReservation::with(['pavilion.clinic', 'surgeon', 'patient','patient_reception.patient_reception_exams'])
            ->where('reservation_status','ACCEPTED')
            ->orderBy('id', 'desc')->get();

        $reservations = [];

        foreach ($pavilion_reservations as $data) {
            $reservations[] = new PavilionReservationEntity(
                $data->id,
                $data->request_date,
                $data->start_date,
                $data->end_date,
                $data->is_hospitalized,
                $data->clinical_samples_quantity,
                $data->is_block,
                $data->hospitalized_days,
                $data->room_type,
                $data->require_anesthetist_staff,
                $data->latex_allergy,
                $data->surgical_instruments,
                $data->special_clinical_supplies_equipment,
                $data->other_observations,
                $data->other_allergies,
                $data->price,
                $data->procedures,
                $data->surgeon_team,
                $data->surgeon_data,
                $data->additional_surgeon_team,
                $data->reservation_status,
                $data->reservation_status_message,
                $data->surgeon,
                $data->pavilion,
                $data->patient,
                $data->time_surgeon,
                $data->supplies,

            );
        }


        return $reservations;

    }



    public function getAllPavilionNotAvailable(int $id, string $dateReserve, int $pavilion_id, int $surgeonId):array
    {

        $date = Carbon::parse($dateReserve);
        $weekStartDate = $date->startOfWeek()->format('Y-m-d H:i:s');
        $weekEndDate = $date->endOfWeek()->format('Y-m-d H:i:s');
        $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);

        $pavilion_ranges = [];
        $pavilion_locked_slots = [];

        foreach ($date_ranges as $date_range) {

            $data = SchedulesApp::getPavilionNotAvailable($id, $date_range, $pavilion_id, $surgeonId);


            foreach ($data['pavilion_ranges'] as $pavilion_range) {
                $pavilion_ranges[] = $pavilion_range;
            }

            foreach ($data['pavilion_locked_slots'] as $pavilion_locked_slot) {
                if(count($pavilion_locked_slot) !== 0){
                    $pavilion_locked_slots[] = $pavilion_locked_slot;

                }
            }

        }
        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' =>$pavilion_locked_slots,
        ];

    }

    public function getAllPavilionNotAvailableAllPavilion(int $id, string $dateReserve, int $surgeonId):array
    {

        $date = Carbon::parse($dateReserve);
        $weekStartDate = $date->startOfWeek()->format('Y-m-d H:i:s');
        $weekEndDate = $date->endOfWeek()->format('Y-m-d H:i:s');
        $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);

        $pavilion_ranges = [];
        $pavilion_locked_slots = [];
        foreach ($date_ranges as $date_range) {

                $data = SchedulesApp::getPavilionNotAvailableAllPavilion($id, $date_range, $surgeonId);

                foreach ($data['pavilion_ranges'] as $pavilion_range) {
                    $pavilion_ranges[] = $pavilion_range;
                }

                foreach ($data['pavilion_locked_slots'] as $pavilion_locked_slot) {
                    if(count($pavilion_locked_slot) !== 0){
                        $pavilion_locked_slots[] = $pavilion_locked_slot;

                    }
                }


        }

        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' =>$pavilion_locked_slots,
        ];

    }

    public function getAllPavilionNotAvailableAllPavilionRangeDate(int $id, string $startDate, string $endDate, int $surgeonId):array
    {
        $weekStartDate = Carbon::parse($startDate)->format('Y-m-d H:i:s');
        $weekEndDate = Carbon::parse($endDate)->format('Y-m-d H:i:s');
        $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);

        $pavilion_ranges = [];
        $pavilion_locked_slots = [];
        foreach ($date_ranges as $date_range) {

            $data = SchedulesApp::getPavilionNotAvailableAllPavilion($id, $date_range, $surgeonId);

            foreach ($data['pavilion_ranges'] as $pavilion_range) {
                $pavilion_ranges[] = $pavilion_range;
            }

            foreach ($data['pavilion_locked_slots'] as $pavilion_locked_slot) {
                if(count($pavilion_locked_slot) !== 0){
                    $pavilion_locked_slots[] = $pavilion_locked_slot;

                }
            }


        }

        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' =>$pavilion_locked_slots,
        ];

    }

    public function cancelPavilionReservation(int $id, string $justification): bool
    {
        $PavilionReservationEloquent = PavilionReservation::find($id);

            if (!$PavilionReservationEloquent) {
                return false;
            }
            $PavilionReservationEloquent->reservation_status = PavilionReservation::REQUEST_STATUS['CANCELLED'];
            $PavilionReservationEloquent->reservation_status_message = $justification;


        return $PavilionReservationEloquent->save();
    }


    public function deletePavilionReservation(int $id): bool
    {
        $pavilionReservationEloquent = $this->eloquent->findOrFail($id);
        return $pavilionReservationEloquent->delete();
    }

    public function find(int $pavilion_reservation_id): ?PavilionReservationEntity
    {

        $eloquentReservation = PavilionReservation::findOrFail($pavilion_reservation_id);

        return new PavilionReservationEntity(
            $eloquentReservation->id,
            $eloquentReservation->request_date,
            $eloquentReservation->start_date,
            $eloquentReservation->end_date,
            $eloquentReservation->is_hospitalized,
            $eloquentReservation->clinical_samples_quantity,
            $eloquentReservation->is_block,
            $eloquentReservation->hospitalized_days,
            $eloquentReservation->room_type,
            $eloquentReservation->require_anesthetist_staff,
            $eloquentReservation->latex_allergy,
            $eloquentReservation->surgical_instruments,
            $eloquentReservation->special_clinical_supplies_equipment,
            $eloquentReservation->other_observations,
            $eloquentReservation->other_allergies,
            $eloquentReservation->price,
            $eloquentReservation->procedures,
            $eloquentReservation->surgeon_team,
            $eloquentReservation->surgeon_data,
            $eloquentReservation->additional_surgeon_team,
            $eloquentReservation->reservation_status,
            $eloquentReservation->reservation_status_message,
            $eloquentReservation->surgeon,
            $eloquentReservation->pavilion,
            $eloquentReservation->patient,
            $eloquentReservation->time_surgeon,
            $eloquentReservation->supplies,

        );
    }

}

