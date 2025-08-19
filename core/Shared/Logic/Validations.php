<?php

namespace Core\Shared\Logic;

use App\Models\Admin;
use App\Models\Assistant;
use App\Models\PavilionReservation;
use App\Models\Room;
use App\Models\Surgeon;
use Carbon\Carbon;
use Carbon\CarbonPeriod;
use function PHPUnit\Framework\isEmpty;

class Validations
{

    public function validationEmail($email):bool
    {
        $admin = Admin::where('email', $email)->first();
        $assistant = Assistant::where('email', $email)->first();
        $surgeon = Surgeon::where('email', $email)->first();

        if ($admin) {
            return true;
        }

        if ($assistant) {
            return true;
        }

        if ($surgeon) {
            return true;
        }

        return false;
    }

    public function RoomValidation($roomType, $startDate, $endDate, $days): array
    {
        if($days == 0){
            return ['isAvailable'=>true, 'message'=>'Habitación disponible'];
        }

        $room = Room::where('type', $roomType)->first();
        $startDate = Carbon::parse($startDate)->format('Y-m-d');
        $endDate = Carbon::parse($endDate)->addDays($days)->format('Y-m-d');
        if(!$room){
            return ['isAvailable'=>false, 'message'=>'No se encontró la habitación'];
        }
        /*$period = CarbonPeriod::create($startDate, $endDate);
        foreach ($period as $date) {
            $reservation = PavilionReservation::where('room_type',$roomType)->where('reservation_status','ACCEPTED')
                ->whereDate('end_date', '<=', $date->format('Y-m-d'))->whereDate('end_date_hospitalized', '>=', $date->format('Y-m-d'))->count();
            if($room->quantity <= $reservation){
                return ['isAvailable'=>false, 'message'=>'No hay habitación disponible para el '. $date->format('d/m/Y')];
            }
        }*/
        return ['isAvailable'=>true, 'message'=>'Habitación disponible'];

    }
}
