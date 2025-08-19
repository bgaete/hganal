<?php

namespace Core\PavilionReservation\Infrastructure\Repositories\Eloquent;

use App\Models\Procedure;
use App\Models\Room;
use App\Models\Setting;
use Carbon\Carbon;
use Core\PavilionReservation\Domain\Entities\TotalsEntity;
use Core\Shared\Domain\DateHelper;

class EloquentVerification
{

    private function getTotalWithOutDiscount($procedureIds, $field, $requireAnesthesia, $dayHospitalized)
    {
        $room_price =0;
        $total_procedure=0;

        $procedures = Procedure::whereIn('id', $procedureIds)->get();


        if($field=='INDIVIDUAL')
        {
            $room= Room::where('type', 'INDIVIDUAL')->first();
            $room_price = $room['price'];
        }

        if($field=='SHARED')
        {
            $room = Room::where('type', 'SHARED')->first();
            $room_price = $room['price'];
        }


        foreach ($procedures as $procedure) {
            if($requireAnesthesia){
                $total_procedure += $procedure['price_base'] + $procedure['price_anesthetist'];
            }else{
                $total_procedure += $procedure['price_base'];
            }
        }

        return $total_procedure + ($room_price * $dayHospitalized);
    }


    public function discountBase(array $proceduresIds): int
    {

        $procedures = Procedure::whereIn('id', $proceduresIds)->orderBy('price_base', 'desc')
            ->orderBy('time_block', 'desc')->get();
        $MoreExpensiveProcedures = $procedures->first();

        $total_price = 0;
        $setting_percentage_procedure= Setting::where('key', 'PERCENTAGE_PROCEDURE')->get()->first()->value;
        $percentage_collect = floatVal($setting_percentage_procedure)/100;
        $percentage_discount = abs($percentage_collect - 1);

        foreach ($procedures as $procedure) {
            if ($procedure['id'] !== $MoreExpensiveProcedures['id']) {
                $total_price += $procedure['price_base'] * $percentage_discount;
            }
        }

        return $total_price;

    }

    public function discountAnesthesia(array $proceduresIds): int
    {

        $procedures = Procedure::whereIn('id', $proceduresIds)->orderBy('price_anesthetist', 'desc')
            ->orderBy('time_block', 'desc')->get();
        $MoreExpensiveProcedures = $procedures->first();

        $total_price = 0;
        $setting_percentage_anesthetist = Setting::where('key', 'PERCENTAGE_ANESTHETIST')->get()->first()->value;
        $percentage_collect = floatVal($setting_percentage_anesthetist)/100;
        $percentage_discount = abs($percentage_collect - 1);

        foreach ($procedures as $procedure) {
            if ($procedure['id'] != $MoreExpensiveProcedures['id']) {
                $total_price += $procedure['price_anesthetist'] * $percentage_discount;
            }
        }

        return round($total_price);

    }

    public function totals(array $procedureIds, bool $requireAnesthesia, string $roomType, int $dayHospitalized, string $timeSurgeon): ?TotalsEntity
    {
        if(!$procedureIds){
            return new TotalsEntity(0, 0, 0, 0, 0);
        }

        $discount_anesthesia = 0;
        $total_overtime_price = 0;
        $total_extra_time=0;
        $price_extra_time = intVal(Setting::where('key', 'EXTRA_TIME')->get()->first()->value);

        $total_time_procedure = Carbon::parse($this->calculateTotalTimeProcedure($procedureIds));
        if($timeSurgeon!=''){
            $time_select=Carbon::parse($timeSurgeon);
            if($time_select->gt($total_time_procedure)){
                $total_overtime_price =  $time_select->floatDiffInHours($total_time_procedure);
            }
            $total_extra_time=$price_extra_time*round($total_overtime_price);
        }

        $sub_total = $this->getTotalWithOutDiscount($procedureIds, $roomType, $requireAnesthesia, $dayHospitalized)+$total_extra_time;

        $total_discount_procedure = $this->discountBase($procedureIds);

        if ($requireAnesthesia) {
            $discount_anesthesia = $this->discountAnesthesia($procedureIds);
        }

        $total = $sub_total - ($total_discount_procedure + $discount_anesthesia);

        return new TotalsEntity($sub_total, $total_discount_procedure, $discount_anesthesia,$total_extra_time, $total);
    }

    public function combinedProcedures(array $proceduresIds): array
    {
            $requested_procedures_id = $proceduresIds;
            $combined_procedures = Procedure::whereJsonLength('combined_procedure', '>', 0)->orderBy('price_base', 'desc')->orderBy('time_block', 'desc')->get();

            foreach ($combined_procedures as $combined_procedure) {
                $combined_procedure_id = $combined_procedure->combined_procedure;
                $intersect_procedure_id = array_intersect($requested_procedures_id, $combined_procedure_id);
                if (array_diff($combined_procedure_id, $intersect_procedure_id) == []) {
                    $requested_procedures_id = array_diff($requested_procedures_id, $intersect_procedure_id);
                    $requested_procedures_id[] = $combined_procedure->id;
                }
            }

            return $requested_procedures_id;
    }

    public function calculateTimeBox(array $procedures_ids): array
    {

        //$combined_procedures_ids = $this->combinedProcedures($procedures_ids);
        $procedures = Procedure::whereIn('id', $procedures_ids)->orderBy('time_block', 'desc')->get();
        $hours = [];
        $new_procedures = [];


        foreach ($procedures as $index => $procedure) {

            if ($index > 0) {
                $procedure->time_block = date('H:i:s', strtotime($procedure->time_block));
            }

            $hours[] = $procedure->time_block;
            $new_procedures[] = $procedure;
        }

        return [
            'procedures' => $new_procedures,
            'total_time' => DateHelper::sumHours($hours)
        ];
    }

    public function calculateTotalTimeProcedure(array $procedures_ids): string
    {

        $procedures = Procedure::whereIn('id', $procedures_ids)->orderBy('time_block', 'desc')->get();
        $hours = [];

        foreach ($procedures as $index => $procedure) {

            if ($index > 0) {
                $procedure->time_block = date('H:i:s', strtotime($procedure->time_block));
            }
            $hours[] = $procedure->time_block;
        }

        return DateHelper::sumHours($hours);
    }

}
