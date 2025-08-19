<?php


namespace App\Http\Controllers\Api\V1;


use App\Http\Controllers\Controller;
use App\Models\HolidaysCalendar;
use App\Models\PavilionReservation;
use App\Models\PavilionSchedule;
use Carbon\Carbon;
use Database\Seeders\PavilionSeeder;
use Willywes\ApiResponse\ApiResponse;

class TestController extends Controller
{

//    /**
//     * Test
//     *
//     * Check that the service is up. If everything is okay, you'll get a 200 OK response.
//     * @group AuthAdmin
//     * @unauthenticated
//     */

    public function index(): \Illuminate\Http\JsonResponse
    {

        $request_type = 'public'; // public
        $pavilion_id = 1;
        $date = request()->date ?? '2021-10-23';

        $holiday_calendar = HolidaysCalendar::whereDate('date', $date)->first();

        if ($holiday_calendar) {
            return ApiResponse::Ok([
                'pavilion_schedules' => [
                    [
                        'schedule_start_time' => '00:00:00',
                        'schedule_end_time' => '23:59:59',
                    ]
                ],
                'pavilion_locked_slots' => [
                    [
                        'title' => "Feriado - {$holiday_calendar->name}",
                        'start_time' => '00:00:00',
                        'end_time' => '23:59:59',
                        'surgery_info' => [],
                        'surgery_teams' => []
                    ]
                ],
            ], 'No existe horario para este pabellón');
        }

        $day_of_week = Carbon::parse($date)->dayOfWeek;

        //////////////////

        $pavilion_schedules = PavilionSchedule::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)->get();
        if (count($pavilion_schedules) <= 0) {
            return ApiResponse::Ok([
                'pavilion_schedules' => [],
                'pavilion_locked_slots' => [],
            ], 'No existe horario para este pabellón');
        }

        $pavilion_schedules = $pavilion_schedules->map(function ($pavilion_schedule) {
            return [
                'schedule_start_time' => $pavilion_schedule->start_time,
                'schedule_end_time' => $pavilion_schedule->end_time,
            ];
        });

        //////////////////

        $pavilion_reservations = PavilionReservation::where('pavilion_id', $pavilion_id)->whereDate('surgery_start_date', $date)->get();
        $pavilion_locked_slots = $pavilion_reservations->map(function ($pavilion_reservation) use ($request_type) {
            return [
                'title' => $request_type == 'public' ? 'No disponible' : $pavilion_reservation->surgery_iso . ' - ' . $pavilion_reservation->surgery_name,
                'start_time' => Carbon::parse($pavilion_reservation->surgery_start_date)->format('H:i:s'),
                'end_time' => Carbon::parse($pavilion_reservation->surgery_end_date)->format('H:i:s'),
                'surgery_info' => [],
                'surgery_teams' => $request_type == 'public' ? [] : $pavilion_reservation->surgery_teams ?? [],
            ];
        });


        return ApiResponse::Ok([
            'pavilion_schedules' => $pavilion_schedules,
            'pavilion_locked_slots' => $pavilion_locked_slots,
        ]);
    }
}
