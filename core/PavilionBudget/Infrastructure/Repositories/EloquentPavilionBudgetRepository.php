<?php

namespace Core\PavilionBudget\Infrastructure\Repositories;

use App\Models\Patient;
use App\Models\PavilionBudget;
use Core\PavilionBudget\Domain\Entities\PatientEntity;
use Core\PavilionBudget\Domain\Entities\PavilionBudgetEntity;
use Core\PavilionBudget\Domain\Interfaces\PavilionBudgetInterface;
use Core\PavilionBudget\Infrastructure\Repositories\Eloquent\EloquentPavilionBudget;
use Carbon\Carbon;
use Carbon\CarbonPeriod;
use App\Http\TempLogic\SchedulesApp;
use Illuminate\Support\Facades\Log;

class EloquentPavilionBudgetRepository implements PavilionBudgetInterface
{

    private $eloquent;

    public function __construct()
    {
        $this->eloquent = new EloquentPavilionBudget();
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

    public function getPavilionBudgetAll():array
    {
        $pavilion_budgets = PavilionBudget::with(['pavilion', 'surgeon', 'patient'])
            ->orderBy('id', 'desc')->get();

        $budgets = [];

        foreach ($pavilion_budgets as $data) {
            $budgets[] = new PavilionBudgetEntity(
                $data->id,
                $data->request_date,
                $data->start_date,
                $data->end_date,
                $data->is_hospitalized,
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
                $data->budget_status,
                $data->budget_status_message,
                $data->surgeon,
                $data->pavilion,
                $data->patient
            );
        }

        return $budgets;

    }

    public function getPavilionBudgetAccepted():array
    {
        $pavilion_budgets = PavilionBudget::with(['pavilion', 'surgeon', 'patient'])
            ->where('budget_status','ACCEPTED')
            ->orderBy('id', 'desc')->get();

        $budgets = [];

        foreach ($pavilion_budgets as $data) {
            $budgets[] = new PavilionBudgetEntity(
                $data->id,
                $data->request_date,
                $data->start_date,
                $data->end_date,
                $data->is_hospitalized,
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
                $data->budget_status,
                $data->budget_status_message,
                $data->surgeon,
                $data->pavilion,
                $data->patient
            );
        }


        return $budgets;

    }



    public function getAllPavilionNotAvailable(string $dateReserve, int $pavilion_id):array
    {

        $date = Carbon::parse('22-02-2022');
        $weekStartDate = $date->startOfWeek()->format('Y-m-d H:i:s');
        $weekEndDate = $date->endOfWeek()->format('Y-m-d H:i:s');
        $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);

        $pavilion_ranges = [];
        $pavilion_locked_slots = [];

        foreach ($date_ranges as $date_range) {

            $data = SchedulesApp::getPavilionNotAvailable($date_range, $pavilion_id);


            foreach ($data['pavilion_ranges'] as $pavilion_range) {
                $pavilion_ranges[] = $pavilion_range;
            }

            foreach ($data['pavilion_locked_slots'] as $pavilion_locked_slot) {
                $pavilion_locked_slots[] = $pavilion_locked_slot;
            }

        }
        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' =>$pavilion_locked_slots,
        ];

    }

    public function cancelPavilionBudget(int $id): bool
    {
        $PavilionBudgetEloquent = PavilionBudget::find($id);

            if (!$PavilionBudgetEloquent) {
                return false;
            }
            $PavilionBudgetEloquent->budget_status = PavilionBudget::REQUEST_STATUS['CANCELLED'];
            $PavilionBudgetEloquent->budget_status_message = 'La reserva ha sido cacelada.';


        return $PavilionBudgetEloquent->save();
    }


    public function deletePavilionBudget(int $id): bool
    {
        $pavilionBudgetEloquent = $this->eloquent->findOrFail($id);
        return $pavilionBudgetEloquent->delete();
    }

}

