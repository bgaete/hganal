<?php

namespace App\Exports;

use App\Models\PavilionReservation;
use Carbon\Carbon;
use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class ReportReservationPrices implements FromView, ShouldAutoSize, WithColumnFormatting
{
    private array $reservations;


    public function __construct(array $reservations)
    {
        $this->reservations = $reservations;
    }

    /**
     * Retorna la vista de la tabla de reservas para exportación en Excel.
     *
     * @return View
     */
    public function view(): View
    {

       return view('excel.viewReservationPrices', [
           'reservations' => $this->reservations,
       ]);
    }

    /**
     * Define el formato de las columnas en el archivo exportado.
     *
     * @return array
     */
    public function columnFormats(): array
    {
        return [
            /*'A' => NumberFormat::FORMAT_NUMBER,
            'B' => NumberFormat::FORMAT_DATE_DDMMYYYY,
            'C' => '[$CLP] #,##0',
            'D' => Type::TYPE_STRING,
            'E' => Type::TYPE_STRING,
            'F' => Type::TYPE_STRING,
            'G' => Type::TYPE_STRING,
            'H' => Type::TYPE_STRING,
            'I' => Type::TYPE_STRING,*/
        ];
    }
}
