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


class ReportPavilionReservationWeek implements FromView, ShouldAutoSize, WithColumnFormatting
{
    public $pavilionTables;

    public function __construct($pavilionTables)
    {
        $this->pavilionTables = $pavilionTables;
    }

    /**
     * @return View
     */
    public function view(): View
    {
        $weekTable = new WeekTable();
        return view('excel.viewReservationWeekTable', [
            'total_headers' => $weekTable->totalHeaders(),
            'table_headers' => $weekTable->getHeaders(),
            'total_headers_pavilion' => $weekTable->totalHeadersPavilion(),
            'table_headers_pavilion' => $weekTable->getHeadersPavilion(),
            'pavilion' => $weekTable->getByPavilion($this->pavilionTables)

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
