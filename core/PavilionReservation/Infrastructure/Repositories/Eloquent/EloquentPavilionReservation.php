<?php

namespace Core\PavilionReservation\Infrastructure\Repositories\Eloquent;

use App\Models\Surgeon;
use App\Models\Pavilion;
use App\Models\Room;
use App\Models\SurgeonTeam;
use App\Models\Procedure;
use App\Models\ProcedureCategory;
use Core\PavilionReservation\Domain\Entities\PatientEntity;
use App\Http\TempLogic\SchedulesApp;
use Carbon\Carbon;
use Carbon\CarbonPeriod;

class EloquentPavilionReservation
{
    public function __construct()
    {
    }

    public function getByIsActive(): array
    {
        $pavilions = Pavilion::orderBy('name')->get();
        $procedures = Procedure::where('is_active', true)->get();
        $procedure_categories = ProcedureCategory::get();
        $rooms = Room::get();
        return [
            'pavilions' => $pavilions,
            'procedures' => $procedures,
            'procedure_categories' => $procedure_categories,
            'rooms'=>$rooms,
        ];

    }

    public function getPavilionSchedulesWeekly(int $surgeon_id, string $date): array
    {
        $surgeon = Surgeon::with('surgeon_blocks')->find($surgeon_id);
        if(isset($surgeon)){
            $pavilion_ids = array_column($surgeon['surgeon_blocks']->toArray(), 'pavilion_id');
        } else {
            $pavilion_ids = [];
        }
        $date = $date ? Carbon::parse($date) : Carbon::now();
        $weekStartDate = $date->startOfWeek()->format('Y-m-d H:i:s');
        $weekEndDate = $date->endOfWeek()->format('Y-m-d H:i:s');
        $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);

        $pavilion_ranges = [];
        $pavilion_locked_slots = [];

        foreach ($date_ranges as $date_range) {

            $data = SchedulesApp::getByDateReservation($date_range, $pavilion_ids, $surgeon_id);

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


    public function findSurgeonTeamBySurgeonId(int $id_number):array
    {
        $surgeon_teams = SurgeonTeam::where('surgeon_id', $id_number)
            ->orderBy('first_name')
            ->get();

        return [
            'surgeon_teams' => $surgeon_teams
        ];
    }

}
