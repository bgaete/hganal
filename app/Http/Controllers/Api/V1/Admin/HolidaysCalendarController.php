<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Models\HolidaysCalendar;
use Carbon\Carbon;
use Core\Admin\Infrastructure\Controllers\DeleteAdminController;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;
use Illuminate\Http\JsonResponse;
use Exception;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;

class HolidaysCalendarController
{

    public function index(): JsonResponse
    {
        try {
            $eloquentHolidaysCalendars = HolidaysCalendar::all();
            return ApiResponse::Ok(['holiday_calendars' => $eloquentHolidaysCalendars]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $eloquentHolidaysCalendar = HolidaysCalendar::find($id);
            return ApiResponse::Ok(['holiday_calendar' => $eloquentHolidaysCalendar]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            $holidaysCalendarEloquent = new HolidaysCalendar();
            $holidaysCalendarEloquent->name = $request->name;
            $holidaysCalendarEloquent->date = Carbon::parse($request->date);
            $holidaysCalendarEloquent->save();
            return ApiResponse::Created(['holiday_calendar' => $holidaysCalendarEloquent]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        try {
            $eloquentHolidaysCalendar = HolidaysCalendar::find($id);
            $eloquentHolidaysCalendar->name = $request->name;
            $eloquentHolidaysCalendar->date = Carbon::parse($request->date);
            $eloquentHolidaysCalendar->save();

            return ApiResponse::Created(['holiday_calendar' => $eloquentHolidaysCalendar]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id): JsonResponse
    {
        try {
            $eloquentHolidaysCalendar = HolidaysCalendar::find($id);
            $eloquentHolidaysCalendar->delete();
            return ApiResponse::Ok(['holiday_calendar' => $eloquentHolidaysCalendar]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
