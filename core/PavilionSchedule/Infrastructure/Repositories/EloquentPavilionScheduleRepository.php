<?php


namespace Core\PavilionSchedule\Infrastructure\Repositories;


use App\Models\PavilionSchedule as EloquentPavilionScheduleModel;
use Carbon\Carbon;
use Carbon\CarbonPeriod;

class EloquentPavilionScheduleRepository
{
    private $EloquentPavilionScheduleModel;

    public function __construct()
    {
        $this->EloquentPavilionScheduleModel = new EloquentPavilionScheduleModel;
    }

    public function getPavilionSchedule(): array
    {
        return $this->EloquentPavilionScheduleModel->all();
    }

    public function saveEventPavilionSchedule($pavilion_id, $start_date, $end_date): bool
    {
        $start_date = Carbon::parse($start_date);
        $end_date = Carbon::parse($end_date);
        $date_ranges = CarbonPeriod::create($start_date, $end_date);
        foreach ($date_ranges as $key => $date_range) {
            $pavilion = $this->EloquentPavilionScheduleModel;
            $pavilion->pavilion_id = $pavilion_id;
            $pavilion->day_of_week = Carbon::parse($date_range)->dayOfWeek;
            $pavilion->start_time = $key == 0 ? $start_date->format('H:i:s') : "00:00:00";
            $pavilion->end_time = $end_date->format('d-m-Y') == Carbon::parse($date_range)->format('d-m-Y') ? $end_date->format('H:i:s') : "23:59:59";
            $pavilion->save();
        }
        return true;
    }

    public function deleteEventPavilionSchedule($id): bool
    {
        $pavilion = $this->EloquentPavilionScheduleModel->find($id);
        if(!$pavilion){
            return false;
        }

        return $pavilion->delete();
    }

}
