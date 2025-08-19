<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\Patient;
use App\Models\PavilionReservation;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;

class SurgeonController extends Controller
{
    public function getCounter(Request $request): \Illuminate\Http\JsonResponse
    {
        try {
            $reservation = PavilionReservation::where('surgeon_id', $request->surgeon_id)->where('is_paid',1)->count();

            return ApiResponse::Ok([
                "countReservationPaid"=> $reservation
            ]);
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    public function getReservations(Request $request): \Illuminate\Http\JsonResponse
    {
        try {
            $reservation = PavilionReservation::where('surgeon_id', $request->surgeon_id)->get();

            return ApiResponse::Ok([
                "reservations"=> $reservation
            ]);
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function getReservationChart(Request $request){
        try {
            $reservations = PavilionReservation::
            select(DB::raw('count(*) as `count`'),DB::raw('sum(total) as `total`'), DB::raw("DATE_FORMAT(end_date, '%m-%Y') date"))
                ->whereDate('end_date', '>=', Carbon::now()->subYear())
                ->where('is_paid', 1)
                ->where('surgeon_id', $request->surgeon_id)
                ->groupby('date')
                ->get();

            $date = [];
            $count = [];
            $total = [];
            foreach ($reservations as $reservation){
                array_push($date, $reservation->date);
                array_push($count, $reservation->count);
                array_push($total, $reservation->total);
            }

            return ApiResponse::Ok(['reservationsChart' => [
                'date'=> $date,
                'count'=> $count,
                'total'=> $total,
            ]]);
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
