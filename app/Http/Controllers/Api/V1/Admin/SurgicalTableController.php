<?php


namespace App\Http\Controllers\Api\V1\Admin;


use App\Exports\DailySurgicalTable;
use App\Http\Controllers\Api\ApiHelper;
use App\Models\Pavilion;
use App\Models\PavilionReservation;
use Carbon\Carbon;
use Core\Shared\Logic\SurgicalTable;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;
use Core\SurgicalTable\Infrastructure\Controllers\GetSurgicalTableController;
use Core\SurgicalTable\Infrastructure\Repositories\EloquentSurgicalTableRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use Willywes\ApiResponse\ApiResponse;

class SurgicalTableController
{

    private $repository;

    /**
     * SurgicalTableController constructor.
     * @param EloquentSurgicalTableRepository $repository
     */
    public function __construct(EloquentSurgicalTableRepository $repository)
    {
        $this->repository = $repository;
    }


    public function getByDate($date): JsonResponse
    {
        try {

            $surgicalTable = new SurgicalTable();

            return ApiResponse::Ok([
                'total_headers' => $surgicalTable->totalHeaders(),
                'table_headers' => $surgicalTable->getHeaders(),
                'surgical_tables' => $surgicalTable->getByDate($date)
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function download(Request $request)
    {
        return Excel::download(new DailySurgicalTable($request->date), 'tabla-cirugias-diaria-'. Carbon::parse($request->date)->format('d-m-Y') .'.xlsx');
    }

}
