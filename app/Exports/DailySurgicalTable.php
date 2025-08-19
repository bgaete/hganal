<?php

namespace App\Exports;


use App\Models\Pavilion;
use Carbon\Carbon;
use Core\Shared\Logic\SurgicalTable;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;
use Core\SurgicalTable\Infrastructure\Repositories\EloquentSurgicalTableRepository;
use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class DailySurgicalTable implements FromView, ShouldAutoSize, WithColumnFormatting
{

    public $date;

    public function __construct($date)
    {
        $this->date = $date;
    }

    /**
     * @return View
     */
    public function view(): View
    {
        $surgicalTable = new SurgicalTable();

        return view('excel.dailySurgicalTable', [
            'total_headers' => $surgicalTable->totalHeaders(),
            'table_headers' => $surgicalTable->getHeaders(),
            'surgical_tables' => $surgicalTable->getByDate($this->date)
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
