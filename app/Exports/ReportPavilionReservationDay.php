<?php

namespace App\Exports;

use App\Models\Pavilion;
use Carbon\Carbon;
use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Core\Shared\Logic\WeekTable;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;


class ReportPavilionReservationDay implements FromView, ShouldAutoSize, WithColumnFormatting
{
    public $pavilionTables;
    public $date;

    public function __construct($pavilionTables, $date)
    {
        $this->pavilionTables = $pavilionTables;
        $this->date = $date;
    }

    /**
     * @return View
     */
    public function view(): View
    {
        return view('excel.viewReservationDayTable', [
            'pavilionTables' => $this->pavilionTables,
            'date' => Carbon::parse($this->date)->format('d/m/Y'),
        ]);
    }

    public function columnFormats(): array
    {
        return [
//            'A' => NumberFormat::FORMAT_NUMBER_00,
//            'B' => NumberFormat::FORMAT_NUMBER_00,
//            'C' => NumberFormat::FORMAT_NUMBER_00,
//            'D' => NumberFormat::FORMAT_NUMBER_00,
//            'F' => NumberFormat::FORMAT_NUMBER_00,
//            'G' => NumberFormat::FORMAT_NUMBER_00,
        ];
    }
}
