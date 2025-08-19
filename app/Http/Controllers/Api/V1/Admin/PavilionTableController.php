<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Exports\ReportPavilionReservationDay;
use Core\PavilionTable\Infrastructure\Controllers\GetPavilionTableController;
use Core\PavilionTable\Infrastructure\Repositories\EloquentPavilionTableRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Carbon\Carbon;
use App\Exports\ReportPavilionReservationMonth;
use App\Exports\ReportPavilionReservationWeek;
use Doctrine\DBAL\Schema\Table;
use League\CommonMark\Extension\Table\TableParser;
use Willywes\ApiResponse\ApiResponse;
use Maatwebsite\Excel\Facades\Excel;
use App\Models\PavilionReservation;
class PavilionTableController
{
    private $repository;

    /**
     * SurgicalTableController constructor.
     * @param EloquentPavilionTableRepository $repository
     */
    public function __construct(EloquentPavilionTableRepository $repository)
    {
        $this->repository = $repository;
    }

    public function getByMonthByClinicId($month,$clinic_id): JsonResponse
    {
      try {

        $controller = new GetPavilionTableController($this->repository);
        return ApiResponse::Ok(['PavilionTables' => $controller->getByPavilionMonth($month, $clinic_id)]);
        } catch (Exception $exception) {
          return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
       }
    }


    public function getByWeek(Request $request):JsonResponse
    {
        try {

            $controller = new GetPavilionTableController($this->repository);
            return ApiResponse::Ok(['PavilionTables' => $controller->getPavilionWeek($request->date_initial, $request->date_end, $request->clinicId)]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getByDay(Request $request): JsonResponse
    {
        try {
            $controller = new GetPavilionTableController($this->repository);
            $pavilionTables = $controller->getPavilionDay($request->date, $request->clinicId);

            // Obtener los datos adicionales que necesitamos
            $reservationIds = collect($pavilionTables)->pluck('id.value')->toArray();

            $additionalData = PavilionReservation::whereIn('id', $reservationIds)
                ->select('id', 'require_anesthetist_staff', 'text_anesthetist_staff')
                ->get()
                ->keyBy('id');

            // Agregar el campo require_anesthetist_staff a cada elemento
            $pavilionTablesWithAnesthetist = collect($pavilionTables)->map(function ($item) use ($additionalData) {
                $reservationId = $item->id->value;
                $reservation = $additionalData->get($reservationId);

                // Agregar el campo require_anesthetist_staff
                $item->require_anesthetist_staff = $reservation && $reservation->require_anesthetist_staff ? 'SI' : 'NO';
                $item->text_anesthetist_staff = $reservation ? $reservation->text_anesthetist_staff : null;
                return $item;
            });

            return ApiResponse::Ok(['PavilionTables' => $pavilionTablesWithAnesthetist]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function downloadExportWeek(Request $request)
    {
        $controller = new GetPavilionTableController($this->repository);
        return Excel::download(new ReportPavilionReservationWeek($controller->getPavilionWeek($request->start_date, $request->end_date,$request->clinicId)), 'tabla-pabellones-semana-'.Carbon::parse($request->start_date)->format('d-m-Y').'-al-'.Carbon::parse($request->end_date)->format('d-m-Y') .'.xlsx');
    }

    function hoursBetweenWithReduction($start, $end, $reduceMinutes = 30) {
        $start = explode(':', $start);
        $end = explode(':', $end);

        $startTotalMinutes = ($start[0] * 60) + $start[1];
        $endTotalMinutes = ($end[0] * 60) + $end[1];

        $totalMinutes = $endTotalMinutes - $startTotalMinutes;

        // Restar los minutos especificados
        $totalMinutes -= $reduceMinutes;

        // Asegurar que no sea negativo
        if ($totalMinutes < 0) {
            $totalMinutes = 0;
        }

        $hours = floor($totalMinutes / 60);
        $minutes = $totalMinutes % 60;

        return number_format($hours + ($minutes / 60), 2);
    }

    public function downloadExportDay(Request $request)
    {
        $controller = new GetPavilionTableController($this->repository);
        $pavilionTables = $controller->getPavilionDay($request->date, $request->clinicId);

        $response = PavilionReservation::with([
            'pavilion',
            'surgeon',
            'patient'
        ])
        ->whereDate('start_date', $request->date)
        ->whereHas('pavilion', function ($q) use ($request) {
            $q->where('clinic_id', $request->clinicId);
        })
        ->orderBy('start_date', 'asc')
        ->get();

        $result = $response->map(function ($item) {
            $room_type = '';
            if ($item->room_type) {
                $room_type = $item->room_type === 'SHARED' ? 'COMPARTIDO' : 'INDIVIDUAL';
            }

            return [
                'id' => $item->id,
                'is_hospitalized' => $item->is_hospitalized ? 'SI' : 'NO',
                'room_type' => $room_type,
                'require_anesthetist_staff' => $item->require_anesthetist_staff == 0 ? 'NO' : 'SI',
                'text_anesthetist_staff' => $item->text_anesthetist_staff ?? '-',
                'hospitalized_days' => $item->hospitalized_days ?? 0,
                'other_allergies' => $item->other_allergies ?? '',
                'other_observations' => $item->other_observations ?? '',
                'allergies' => $item->allergies ?? '',
                'observations' => $item->observations ?? ''
            ];
        });

        $resultMap = [];
        foreach ($result as $row) {
            $resultMap[$row['id']] = $row;
        }

        // Mapear correctamente los datos según los títulos de la tabla
        foreach ($pavilionTables as $value) {
            $id = $value->id->value;

            // Calcular las horas restando 30 minutos
            if ($value->start_hour_request !== '') {
                $value->calculated_hours = self::hoursBetweenWithReduction(
                    $value->start_hour_request,
                    $value->end_hour_request,
                    30
                );
            } else {
                $value->calculated_hours = self::hoursBetweenWithReduction(
                    $value->start_hour,
                    $value->end_hour,
                    30
                );
            }

            if (isset($resultMap[$id])) {
                $match = $resultMap[$id];

                // Mapear los datos adicionales
                $value->is_hospitalized = $match['is_hospitalized'];
                $value->room_type = $match['room_type'];
                $value->require_anesthetist_staff = $match['require_anesthetist_staff'];
                $value->text_anesthetist_staff = $match['text_anesthetist_staff'];
                $value->hospitalized_days = $match['hospitalized_days'];
                $value->other_allergies = $match['other_allergies'];
                $value->other_observations = $match['other_observations'];
                $value->allergies = $match['allergies'];
                $value->observations = $match['observations'];
            }
        }

        return Excel::download(
            new ReportPavilionReservationDay($pavilionTables, $request->date),
            'tabla-pabellones-diaria-'.Carbon::parse($request->date)->format('d-m-Y') .'.xlsx'
        );
    }

    public function downloadExportMonth(Request $request)
    {
        return Excel::download(new ReportPavilionReservationMonth($request->date, $request->calendar), 'tabla-pabellones-mes-'.$request->date.'.xlsx');
    }
}
