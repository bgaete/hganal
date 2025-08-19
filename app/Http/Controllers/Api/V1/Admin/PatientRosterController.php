<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use App\Models\Postoperative;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\PatientRoster;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\View;

class PatientRosterController extends Controller
{

    public function index($date)
    {
        $patient_rosters = $this->getListFromDate($date);
        return ApiResponse::Ok([
            'patient_rosters' => $patient_rosters,
        ]);
    }

    public function exportExcel($date)
    {
        try {
            $patient_rosters = $this->getListFromDate($date);
            return Excel::download(new PatientRoster($patient_rosters), 'Planilla-de-pacientes-' . $date . '.xlsx');
        } catch (Exception $e) {
            return ApiResponse::InternalServerError($e->getMessage());
        }
    }

    public function exportPdf(Request $request)
    {
        try {

            $patient_rosters = $this->getListFromDate($request->date);

            $page1 = View::make('pdfs.patient_rosters_page1', [
                'type' => 'pdf',
                'patient_rosters' => $patient_rosters,
            ])->render();

            $page2 = View::make('pdfs.patient_rosters_page2', [
                'type' => 'pdf',
                'patient_rosters' => $patient_rosters,
            ])->render();

            // Combine HTML content of all pages
            $html = "<html><body>{$page1}<div style='page-break-after: always;'></div>{$page2}</body></html>";

            $pdf = PDF::loadView('pdfs.patient_rosters', [
                'type' => 'pdf',
                'patient_rosters' => $patient_rosters,
            ]);

            $pdf = PDF::loadHtml($html);

            return $pdf->setPaper('a4', 'landscape')->setWarnings(false)->stream('Planilla-de-pacientes-' . $request->date . '.pdf');
            return $pdf->download('Planilla-de-pacientes-' . $request->date . '.pdf');
        } catch (Exception $e) {
            return ApiResponse::InternalServerError($e->getMessage());
        }
    }

    private function getListFromDate($date)
    {
        return Postoperative::with([
            'pavilion_reservation.pavilion',
            'pavilion_reservation.patient',
            'pavilion_reservation.surgeon',

        ])
            ->whereDate('recovery_entry_date', $date)
            ->get();
    }
}
