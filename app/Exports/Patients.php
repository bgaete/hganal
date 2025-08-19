<?php

namespace App\Exports;

use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class Patients implements FromView, ShouldAutoSize, WithColumnFormatting
{

    function __construct($patients)
    {
        $this->patients = $patients;
    }

    /**
     * @return View
     */
    public function view(): View
    {
        $response = ['data' => $this->patients];
        return view('excel.patients')->with('response',$response);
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
