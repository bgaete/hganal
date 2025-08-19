<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Api\Web\V2\Core\Customer\OrderRepository;
use App\Http\Controllers\Controller;
use App\Models\PavilionReservation;
use App\Models\Surgeon;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use App\Models\Patient;
use App\Models\Postoperative;
use App\Models\PostoperativeAdverseEvent;
class DashboardController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth:admin-api']);
    }

    public function getReservationsByClinic(Request $request): JsonResponse
    {
        try {
            // Obtener el mes del parámetro, por defecto el mes actual
            $month = $request->input('month', Carbon::now()->format('Y-m'));

            // Validar formato del mes
            if (!preg_match('/^\d{4}-\d{2}$/', $month)) {
                return ApiResponse::BadRequest('Formato de mes inválido. Use YYYY-MM');
            }

            // Crear fechas de inicio y fin del mes
            $date = Carbon::createFromFormat('Y-m', $month);
            $startDate = $date->copy()->startOfMonth();
            $endDate = $date->copy()->endOfMonth();

            // Consulta para obtener reservas aceptadas por clínica en el mes especificado
            $reservations = PavilionReservation::with('pavilion.clinic')
                ->where('reservation_status', 'ACCEPTED')
                ->whereBetween('start_date', [$startDate, $endDate])
                ->get();

            // Procesar resultados usando el mismo patrón que en getCounter
            $reservationsByClinic = $reservations
                ->groupBy(function ($item) {
                    return optional(optional($item->pavilion)->clinic)->name ?? 'Sin clínica';
                })
                ->map(fn($group) => $group->count());

            $total = $reservations->count();

            // Asegurar que las clínicas principales aparezcan aunque tengan 0
            $defaultClinics = ['Vitacura', 'Lo Barnechea', 'Sin clínica'];
            foreach ($defaultClinics as $clinic) {
                if (!isset($reservationsByClinic[$clinic])) {
                    $reservationsByClinic[$clinic] = 0;
                }
            }

            return ApiResponse::Ok([
                'total' => $total,
                'by_clinic' => $reservationsByClinic,
                'month' => $month,
                'period' => [
                    'start' => $startDate->format('Y-m-d'),
                    'end' => $endDate->format('Y-m-d')
                ]
            ]);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getCounter(): JsonResponse
    {
        try {
            $surgeons = Surgeon::count();
            $patients = Patient::count();
            $reservation = PavilionReservation::count();

            // Obtener postoperatorios del año actual
            $postoperativeIds = Postoperative::whereYear('recovery_entry_date', date('Y'))->pluck('id');

            // Promedio de días hospitalizado
            $postoperative_time_avg = intval(
                Postoperative::whereIn('id', $postoperativeIds)->avg('days_hospitalized')
            );

            // Eventos adversos en el año
            $adverse_events_by_year = PostoperativeAdverseEvent::whereIn('postoperative_id', $postoperativeIds)->count();

            // Reservas aceptadas último mes por clínica
            $reservations = PavilionReservation::with('pavilion.clinic')
                ->where('reservation_status', 'ACCEPTED')
                ->whereBetween('start_date', [
                    Carbon::now()->startOfMonth(),
                    Carbon::now()->endOfMonth(),
                ])
                ->get();

            $reservationsByClinic = $reservations
                ->groupBy(function ($item) {
                    return optional(optional($item->pavilion)->clinic)->name ?? 'Sin clínica';
                })
                ->map(fn($group) => $group->count());

            // Calcular el total SOLO de las reservas con clínica (excluyendo "Sin clínica")
            $totalReservations = $reservations
                ->filter(function ($item) {
                    return optional(optional($item->pavilion)->clinic)->name !== null;
                })
                ->count();

            return ApiResponse::Ok([
                "postoperative_time_avg"   => $postoperative_time_avg,
                "adverse_events_by_year"   => $adverse_events_by_year,
                "countSurgeon"             => $surgeons,
                "countPatient"             => $patients,
                "countReservationPaid"     => $reservation,
                "reservationsByClinic"     => [
                    'total'     => $totalReservations,
                    'by_clinic' => $reservationsByClinic,
                ],
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getReservationPaidMonth(): JsonResponse
    {
        try {
            $reservations = PavilionReservation::select(DB::raw('count(*) as `count`'), DB::raw('sum(total) as `total`'), DB::raw("DATE_FORMAT(end_date, '%m-%Y') date"))
                ->whereDate('end_date', '>=', Carbon::now()->subYear())
                ->where('is_paid', 1)
                ->groupBy('date')
                ->get();

            $date = [];
            $count = [];
            $total = [];
            foreach ($reservations as $reservation) {
                array_push($date, $reservation->date);
                array_push($count, $reservation->count);
                array_push($total, $reservation->total);
            }

            return ApiResponse::Ok(['reservationsPaid' => [
                'date' => $date,
                'count' => $count,
                'total' => $total,
            ]]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
