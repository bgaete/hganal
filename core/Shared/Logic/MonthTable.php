<?php

namespace Core\Shared\Logic;

use App\Models\Pavilion;
use App\Models\PavilionReservation;
use Carbon\Carbon;
use Core\PavilionTable\Domain\Entities\PavilionTableMonth;

class MonthTable
{


public function generateMatrix( $year, $month, $formatDay, $weekStartsOn, $daysInWeek){
//    $date = new Date(year, month);
//    $startDay = startOfMonth(date);
//    $lastDay = endOfMonth(date);
//
//    $startDate = startOfWeek(startDay, { weekStartsOn });
//    $rows = differenceInCalendarWeeks(lastDay, startDay, { weekStartsOn }) + 1;
//    $cols = daysInWeek;
//    $totalDays = rows * cols;

//    return Array.from({ length: totalDays }).map((_, index) => addDays(startDate, index))
//        .map((day) => (typeof formatDay === 'function' ? formatDay(day) : day))
//        .reduce((matrix, current, index, days) => {
//    return index % cols === 0
//        ? [...matrix, days.slice(index, index + cols)]
//        : matrix;
//}, []);
}



    public function getByPavilion($date):array
    {
        $date = explode('-',$date);

        $eloquentPavilionTables = PavilionReservation::with('pavilion', 'surgeon','patient_reception.patient_reception_exams')

            ->where('reservation_status', 'ACCEPTED')

            ->whereMonth('start_date',intval($date[0]))

            ->whereYear('start_date', $date[1])

            ->orderBy('start_date', 'asc')

            ->orderBy('pavilion_id', 'asc')->get();

        $pavilionReservations = [];

        $date='';
        $result = [];

        foreach ($eloquentPavilionTables as $item){
            $pavilions=[];

            $start_date=Carbon::parse($item->start_date)->format('d-m-Y');

            if ($date != $start_date) {
                $date=$start_date;
                $result = $eloquentPavilionTables->filter(function ($value) use ($date) {
                    return Carbon::parse($value->start_date)->format('d-m-Y')==$date;
                });
                foreach($result as $item){
                    $pavilions[] = [
                        'reservation_id'=>$item->id,
                        'pavilion' => $item->pavilion,
                        'surgeon' => $item->surgeon];
                }
                $day=Carbon::createFromFormat('d-m-Y',$date)->day;

                $pavilionReservations[]=new PavilionTableMonth($day, $item->start_date, $pavilions);
            }
        }

        return $pavilionReservations;

    }

    public function getHeaders()
    {
        return [
            'LUNES',
            'MARTES',
            'MIERCOLES',
            'JUEVES',
            'VIERNES',
            'SABADO',
            'DOMINGO'
        ];
    }

    public function getHeadersPavilion()
    {
        return [
            'P1',
            'P2',
            'P3',
            'P4'
        ];
    }

    public function totalHeaders()
    {
        return count($this->getHeaders());
    }

    public function totalHeadersPavilion()
    {
        return count($this->getHeadersPavilion());
    }

    private function diffTime($start, $finish)
    {
        $totalDuration = $finish->diffInSeconds($start);
        return gmdate('H:i:s', $totalDuration);
    }


}
