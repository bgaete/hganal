<?php


namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Requests\Pavilion\RequestStorePavilion;
use App\Http\TempLogic\SchedulesApp;
use Carbon\Carbon;
use Carbon\CarbonPeriod;
use Core\PavilionSchedule\Infrastructure\Repositories\EloquentPavilionScheduleRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Willywes\ApiResponse\ApiResponse;
use Illuminate\Http\Request;

class PavilionScheduleController
{

    private $repository;


    public function __construct(EloquentPavilionScheduleRepository $repository)
    {
        $this->repository = $repository;
    }


    public function index($id): JsonResponse
    {
        try {
            $date = Carbon::now();
            $weekStartDate = $date->startOfWeek()->format('Y-m-d H:i:s');
            $weekEndDate = $date->endOfWeek()->format('Y-m-d H:i:s');
            $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);
            $pavilion_locked_slots = [];

            foreach ($date_ranges as $date_range) {

                $data = SchedulesApp::getCalendarPavilion($id, $date_range);


                foreach ($data['pavilion_locked_slots'] as $pavilion_locked_slot) {
                    if(count($pavilion_locked_slot) !== 0){
                        $pavilion_locked_slots[] = $pavilion_locked_slot;

                    }
                }

            }
            return ApiResponse::Ok([
                'pavilion_locked_slots' =>$pavilion_locked_slots,
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            if($this->repository->saveEventPavilionSchedule($request->pavilion_id, $request->start_date, $request->end_date)){
                return ApiResponse::Ok(null, 'Pabellón creado con éxito');
            }
            return ApiResponse::BadRequest();

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function delete(Request $request): JsonResponse
    {
        try {
            if($this->repository->deleteEventPavilionSchedule($request->id)){
                return ApiResponse::Ok(null, 'Pabellón eliminado con éxito');
            }
            return ApiResponse::BadRequest();

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
