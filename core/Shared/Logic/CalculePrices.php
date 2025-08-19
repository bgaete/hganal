<?php

namespace Core\Shared\Logic;

use App\Models\DiscountSurgeon;
use App\Models\Procedure;
use App\Models\Room;
use App\Models\Setting;
use Carbon\Carbon;
use Core\Shared\Domain\DateHelper;
use phpDocumentor\Reflection\DocBlock\Tags\Return_;

class CalculePrices
{
    private $proceduresIds = [];

    public function __construct($proceduresIds = [])
    {
        $this->proceduresIds = $proceduresIds;
    }

    public function calculeProcedures(array $discount, string $roomType, int $dayHospitalized): array
    {

        $procedures = Procedure::whereIn('id', $this->proceduresIds)->get();
        $MoreExpensiveProcedures = null;
        $priceProcedurePrev = 0;
        foreach ($procedures as $procedure) {
            $priceProcedure = self::getProcedureValue($procedure, $roomType, $dayHospitalized, $discount);

            if ($priceProcedure > $priceProcedurePrev || $MoreExpensiveProcedures == null) {
                $priceProcedurePrev = $priceProcedure;
                $MoreExpensiveProcedures = $procedure;
            }
        }
        $totalPrice = 0;
        $totalDiscount = 0;
        $subtotal = 0;

        $settingPercentageProcedure = Setting::where('key', 'PERCENTAGE_PROCEDURE')->get()->first()->value;

        $percentageCollect = floatVal($settingPercentageProcedure) / 100;
        $percentageDiscount = abs($percentageCollect - 1);

        $arrayProcedures = [];

        foreach ($procedures as $procedure) {
            $totalDiscountProcedure = 0;
            if ($procedure['id'] != $MoreExpensiveProcedures['id']) {

                $price_procedure = self::getProcedureValue($procedure, '', 0, $discount);

                $totalPrice += $price_procedure * $percentageCollect;
                $totalPriceProcedure = $price_procedure * $percentageCollect;

                $totalDiscount += $price_procedure * $percentageDiscount;
                $totalDiscountProcedure = $price_procedure * $percentageDiscount;
            } else {
                $price_procedure = self::getProcedureValue($procedure, $roomType, $dayHospitalized, $discount);

                $totalPrice += $price_procedure;
                $totalPriceProcedure = $price_procedure;

            }

            $subtotal += $price_procedure;
            $subtotalProcedure = $price_procedure;

            $item_procedure = [
                "id" => $procedure->id,
                "code" => $procedure->code,
                "abbreviation" => $procedure->abbreviation,
                "price_anesthetist" => $procedure->price_anesthetist,
                "name" => $procedure->name,
                "subtotal" => $subtotalProcedure,
                "discount" => $totalDiscountProcedure,
                "total" => $totalPriceProcedure,
            ];

            array_push($arrayProcedures, $item_procedure);
        }

        return
            [
                'subtotal' => round($subtotal),
                'discount' => round($totalDiscount),
                'total' => round($totalPrice),
                'procedures' => $arrayProcedures
            ];

    }

    public function calculeSupplies($selectedSupplies = []): array
    {
        $totalPrice = 0;
        $arraySupplies = [];
        foreach ($selectedSupplies ?? [] as $supply) {

            $item_procedure = [
                "id" => $supply['id'],
                "code" => $supply['code'],
                "description" => $supply['description'],
                "price" => $supply['price'],
                "quantity" => $supply['quantity'],
                "subtotal" => $supply['price'] * $supply['quantity'],
                "total" => $supply['price'] * $supply['quantity'],
            ];
            $totalPrice += $supply['price'] * $supply['quantity'];
            array_push($arraySupplies, $item_procedure);
        }

        return
            [
                'subtotal' => round($totalPrice),
                'total' => round($totalPrice),
                'supplies' => $arraySupplies
            ];

    }


    private function getProcedureValue($procedure, $roomType, $dayHospitalized, $discount)
    {
        $discount_rate = 1;

        foreach ($discount as $item) {
            if (in_array($procedure->id, array_column($item['discount_procedures'], 'id'))) {
                $discount_rate = abs((floatVal($item['discount']) / 100) - 1);
            }
        }
        $price_procedure = 0;
        if ($dayHospitalized == null || $dayHospitalized == 0) {
            $price_procedure = $procedure['price_hospitalization_ambulatory'] ?? $procedure['price_hospitalization_night_shared'];
        } else {
            if ($roomType == "SHARED") {
                $price_procedure = $procedure['price_hospitalization_night_shared'] ?? 0;

            } else if ($roomType == "INDIVIDUAL") {
                $price_procedure = $procedure['price_hospitalization_night_individual'] ?? 0;

            }
        }
        return round($price_procedure * $discount_rate);

    }

    public function calculeTotalAnesthetist(): array
    {
        $procedures = Procedure::whereIn('id', $this->proceduresIds)->orderBy('price_anesthetist', 'desc')
            ->orderBy('time_block', 'desc')->get();
        $MoreExpensiveProcedures = $procedures->first();

        $totalPrice = 0;
        $totalDiscount = 0;
        $subtotal = 0;
        $settingPercentageAnesthetist = Setting::where('key', 'PERCENTAGE_ANESTHETIST')->get()->first()->value;
        $percentageCollect = floatVal($settingPercentageAnesthetist) / 100;
        $percentageDiscount = abs($percentageCollect - 1);

        foreach ($procedures as $procedure) {
            $subtotal += $procedure['price_anesthetist'];

            if ($procedure['id'] != $MoreExpensiveProcedures['id']) {
                $totalPrice += $procedure['price_anesthetist'] * $percentageCollect;
                $totalDiscount = $procedure['price_anesthetist'] * $percentageDiscount;
            } else {
                $totalPrice += $procedure['price_anesthetist'];
            }
        }

        return
            [
                'subtotal' => round($subtotal),
                'discount' => round($totalDiscount),
                'total' => round($totalPrice)
            ];

    }


    public function calculeTotalExtraTime($timeSurgeon): int
    {
        $totalPriceHour = 0;
        $totalOvertimePrice = 0;
        $price_extra_time = intVal(Setting::where('key', 'EXTRA_TIME')->get()->first()->value);

        $totalTimeProcedure = Carbon::parse($this->calculateTotalTimeProcedure($this->proceduresIds));
        if ($timeSurgeon != '') {
            $time_select = Carbon::parse($timeSurgeon);
            if ($time_select->gt($totalTimeProcedure)) {
                $totalOvertimePrice = $time_select->floatDiffInHours($totalTimeProcedure);
            }
            $totalPriceHour = $price_extra_time * round($totalOvertimePrice);
        }

        return $totalPriceHour;

    }

    public function calculeTotalExtraNight(string $roomType, int $dayHospitalized): int
    {
        $totalExtraNight = 0;
        if ($dayHospitalized >= 2) {
            $totalExtraNight = ($dayHospitalized - 1) * Room::where('type', $roomType)->get()->first()->price_extra_night;
        }
        return $totalExtraNight;
    }

    public function calculeTotalClinicalSamples(int $clinicalSampleQuantity = 1): int
    {
        $priceClinicalSampleQuantity = intVal(Setting::where('key', 'PRICE_CLINICAL_SAMPLES')->get()->first()->value);

        return $clinicalSampleQuantity * $priceClinicalSampleQuantity;
    }

    public function calculateTotalTimeProcedure(): string
    {
        if (count($this->proceduresIds) == 0) {
            return "00:00:00";
        }

        $procedures = Procedure::whereIn('id', $this->proceduresIds)->orderBy('time_block', 'desc')->get();
        $hours = [];


        foreach ($procedures as $index => $procedure) {

            if ($index > 0) {
                $procedure->time_block = date('H:i:s', strtotime($procedure->time_block));
            }
            $hours[] = $procedure->time_block;
        }

        return DateHelper::sumHours($hours);
    }

    public function getDiscountSurgeon(int $surgeon_id): array
    {
        return DiscountSurgeon::with('discount_procedures')
            ->where('surgeon_id', $surgeon_id)
            ->get()
            ->toArray();
    }

    public function calculeOverTimeAnesthetist($timeSurgeon, $timeProcedure)
    {
        if($timeProcedure->lessThan($timeSurgeon)) {

            $diff = $timeProcedure->diffInSeconds($timeSurgeon);
            $setting_overtime_anesthetist = floatVal(Setting::where('key', 'OVERTIME_ANESTHETIST')->get()->first()->value);

           return round($diff/3600) * $setting_overtime_anesthetist;
        }else{
            return 0;
        }

    }
}
