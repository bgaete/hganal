<?php

namespace Core\Shared\Logic;

use App\Models\Pavilion;
use App\Models\PavilionReservation;
use Carbon\Carbon;
use Core\PavilionTable\Domain\Entities\PavilionTableMonth;

class WeekTable
{


    public function getByPavilion($pavilionTable):array
    {
        $lunes=[];
        $martes=[];
        $miercoles=[];
        $jueves=[];
        $viernes=[];
        $sabado=[];
        $domingo=[];

        if (!empty($pavilionTable)) {

            foreach ($pavilionTable as $item) {


                if(strcmp($item->day,'lunes') === 0) {
                    $lunes[] = $item;
                }
                if(strcmp($item->day,'martes') === 0) {
                    $martes[] = $item;
                }
                if (strcmp($item->day,'miércoles') === 0) {
                    $miercoles[] = $item;
                }
                if (strcmp($item->day,'jueves') === 0) {
                    $jueves[] = $item;
                }
                if (strcmp($item->day,'viernes') === 0) {
                    $viernes[] = $item;
                }
                if (strcmp($item->day,'sabado') === 0) {
                    $sabado[] = $item;
                }
                if (strcmp($item->day,'domingo') === 0) {
                    $domingo[] = $item;
                }
            }

        }

        return [
            'lunes' =>$lunes,
            'martes' => $martes,
            'miercoles' => $miercoles,
            'jueves' => $jueves,
            'viernes'=> $viernes,
            'sabado' => $sabado,
            'domingo' => $domingo
        ];
    }

    public function getHeaders()
    {
        return [
            'LUNES' ,
            'MARTES' ,
            'MIERCOLES',
            'JUEVES' ,
            'VIERNES' ,
            'SABADO' ,
            'DOMINGO' ,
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

    public function mapPavilion(){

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
