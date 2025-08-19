<?php

namespace App\Http\Controllers\Api\V1\PavilionReservation;

use App\Http\Controllers\Controller;
use App\Models\Procedure;
use App\Models\Surgery;
use Carbon\Carbon;
use Core\Shared\Logic\CalculePrices;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\DB;
use Willywes\ApiResponse\ApiResponse;

class PavilionVerificationController extends Controller
{
    private $verificationController;

    public function __construct(\Core\PavilionReservation\Infrastructure\Controllers\VerificationController $verificationController)
    {
        $this->verificationController = $verificationController;
    }


    /*public function combinedProcedures(Request $request): JsonResponse
    {
        try {

            $response = $this->verificationRepository->combinedProcedures($request->surgeries_ids);

            return ApiResponse::Ok(['surgeries' => $response ?? 0]);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception->getMessage()));
        }
    }*/

    /**
     * @param Request $request
     * @return JsonResponse
     */
    public function totals(Request $request)
    {
        $surgeon_id = (int) $request->surgeon_id;
        $procedureIds = $request->procedures_ids;
        $calculePrices = new CalculePrices($procedureIds);
        $requiereAnesthesia = $request->require_anesthesia;
        $selectedSupplies = $request->selectedSupplies;
        $is_biopsia = (bool) $request->is_biopsia;
        $roomType = $request->room_type ?? '';
        $dayHospitalized = $request->day_hospitalized ?? 0;
        $clinicalSamplesQuantity = $request->clinical_samples_quantity ?? 0;
        $timeSurgeon = $request->time_surgeon ?? '';
        $timeProcedure = $request->time_procedure ?? $calculePrices->calculateTotalTimeProcedure();

        $calculeAnesthetist = $calculePrices->calculeTotalAnesthetist();

        $discount = $calculePrices->getDiscountSurgeon($surgeon_id);
        if($requiereAnesthesia == 1){
            $subTotalAnesthetist = $calculeAnesthetist['subtotal'];
            if($timeSurgeon){
                $calculeOverTimeAnesthetist = $calculePrices->calculeOverTimeAnesthetist(Carbon::parse($timeSurgeon), Carbon::parse($timeProcedure) );

            }else{
                $calculeOverTimeAnesthetist = 0;
            }
            $totalAnesthetist = $calculeAnesthetist['total'];
            $discountAnesthetist = $calculeAnesthetist['discount'];
        }else{
            $subTotalAnesthetist = 0;
            $calculeOverTimeAnesthetist = 0;
            $totalAnesthetist = 0;
            $discountAnesthetist = 0;
        }

        $clinicalSamplesPrices = 0;

        if($is_biopsia){
            $clinicalSamplesPrices = $calculePrices->calculeTotalClinicalSamples($clinicalSamplesQuantity);
        }

        $dataCalculeSupplies = $calculePrices->calculeSupplies($selectedSupplies);

        $subtotal = $calculePrices->calculeProcedures($discount, $roomType, $dayHospitalized)['subtotal']
            + $subTotalAnesthetist
            + $calculePrices->calculeTotalExtraTime($timeSurgeon)
            + $calculePrices->calculeTotalExtraNight($roomType, $dayHospitalized)
            + $clinicalSamplesPrices
            + $calculeOverTimeAnesthetist
            + $dataCalculeSupplies['subtotal'];

        $total = $calculePrices->calculeProcedures($discount, $roomType, $dayHospitalized)['total']
            + $totalAnesthetist
            + $calculePrices->calculeTotalExtraTime($timeSurgeon)
            + $calculePrices->calculeTotalExtraNight($roomType, $dayHospitalized)
            + $clinicalSamplesPrices
            + $calculeOverTimeAnesthetist
            + $dataCalculeSupplies['total'];

        $response =  [
            'totals' => [
                'sub_total' => $subtotal,
                'total' => $total,
                'discount_anesthetist' => $discountAnesthetist,
                'total_anesthetist' => $totalAnesthetist,
                'subtotal_anesthetist' => $subTotalAnesthetist,
                'total_overtime_anesthetist' => $calculeOverTimeAnesthetist,
                'total_discount_procedure' => $calculePrices->calculeProcedures($discount, $roomType, $dayHospitalized)['discount'],
                'total_extra_time' => $calculePrices->calculeTotalExtraTime($timeSurgeon),
                'total_extra_night' =>$calculePrices->calculeTotalExtraNight($roomType, $dayHospitalized),
                'total_clinical_samples_prices' =>$clinicalSamplesPrices
            ],
            'procedures' => $calculePrices->calculeProcedures($discount, $roomType, $dayHospitalized)['procedures'],
            'supplies' => $dataCalculeSupplies['supplies'],
        ];

        return ApiResponse::Ok(['calcules_prices'=>$response]);

    }


    /**
     * @param Request $request
     * @return JsonResponse
     */
    public function calculateTimeBox(Request $request): JsonResponse
    {

        $response = $this->verificationController->calculateTimeBox(self::getSurgeryCombined($request->procedures_ids));
        return $response;
    }

    private function getSurgeryCombined($procedures_ids): array
    {
        $procedures = Procedure::with('surgeries')->whereIn('id', $procedures_ids)->get();

        $proceduresIdsResults = [];
        $surgeriesIds =  [];
        foreach ($procedures as $procedure){
            foreach ($procedure->surgeries as $surgery){
                array_push($surgeriesIds, $surgery->id);
            }
        }
        $blackListSurgeriesIds = [];
        foreach ($surgeriesIds as $surgeriesId){
            $surgery_procedures = DB::table('surgery_procedure')
                                ->where('surgery_id',$surgeriesId)->pluck('procedure_id')->toArray();

            $procedures = Procedure::with('surgeries')->whereIn('id', $surgery_procedures)->get()->sortByDesc(function($procedures)
            {
                return $procedures->surgeries->count();
            });
            foreach ($procedures as $procedure){
                $surgeriesIdPossible = $procedure->surgeries->pluck('id')->toArray();
                $inter_arrays = array_intersect($surgeriesIdPossible,$surgeriesIds);

                foreach ($surgeriesIdPossible as $ItemSurgeriesIdPossible){
                    if(in_array($ItemSurgeriesIdPossible, $blackListSurgeriesIds)){
                        continue 2;
                    }
                }
                if(count($inter_arrays) === count($surgeriesIdPossible) ){
                    array_push($proceduresIdsResults,$procedure->id);
                    $proceduresIdsResults = array_unique($proceduresIdsResults);
                    foreach ($surgeriesIdPossible as $ItemSurgeriesIdPossible){
                        array_push($blackListSurgeriesIds, $ItemSurgeriesIdPossible);
                    }
                }
            }


        }

        return $proceduresIdsResults;

    }

}
