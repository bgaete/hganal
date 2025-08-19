<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Illuminate\Contracts\View\View;
use Core\Shared\Logic\MonthTable;

class ReportPavilionReservationMonth implements FromView, ShouldAutoSize, WithColumnFormatting
{
    public $date;
    public $calendar;

    public function __construct($date, $calendar)
    {
        $this->date = $date;
        $this->calendar = $calendar;
    }

    /**
     * @return View
     */
    public function view(): View
    {
        $monthTable = new MonthTable();

        return view('excel.viewReservationMonthTable', [
            'total_headers' => $monthTable->totalHeaders(),
            'table_headers' => $monthTable->getHeaders(),
            'total_headers_pavilion' => $monthTable->totalHeadersPavilion(),
            'table_headers_pavilion' => $monthTable->getHeadersPavilion(),
            'reservation_month'=> $monthTable->getByPavilion($this->date),
            'calendar'=> $this->calendar,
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
