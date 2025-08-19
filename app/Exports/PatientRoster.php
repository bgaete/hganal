<?php

namespace App\Exports;

use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class PatientRoster implements FromView, ShouldAutoSize, WithColumnFormatting
{
    protected $patient_rosters;

    function __construct($patient_rosters)
    {
        $this->patient_rosters = $patient_rosters;
    }

    /**
     * @return View
     */
    public function view(): View
    {
        $response = ['data' => $this->patient_rosters];
        return view('excel.patient_rosters')->with('response', $response);
    }

    public function columnFormats(): array
    {
        return [
            //    'A' => NumberFormat::FORMAT_TEXT,
            //    'B' => NumberFormat::FORMAT_TEXT,
            //    'C' => NumberFormat::FORMAT_TEXT,
            //    'D' => NumberFormat::FORMAT_TEXT,
            //    'E' => NumberFormat::FORMAT_TEXT,
            //    'F' => NumberFormat::FORMAT_TEXT,
            //    'G' => NumberFormat::FORMAT_TEXT,
        ];
    }
}
