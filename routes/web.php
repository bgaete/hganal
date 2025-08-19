<?php

use App\Exports\Counter\ReportGeneralCounters;
use App\Models\PavilionReservation;
use App\Packages\Hydra\Actions\HydraNewPavilionScheduleDoctor;

use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Route;
use Maatwebsite\Excel\Facades\Excel;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('excel', function () {
//    return view('excel.dailySurgicalTable');
    return Excel::download(new \App\Exports\DailySurgicalTable(), 'dailySurgicalTable.xlsx');
});

Route::get('pdf', function () {

    $budget = \App\Models\PavilionBudget::with(['patient', 'surgeon'])->first()->toArray();

    $budget->procedures = json_decode($budget->procedures);
    $budget->price = json_decode($budget->price);

    return $budget;

    $data = [
        'type' => 'pdf',
        'budget' => $budget
    ];

    return view('pdfs.budget', $data);

    $pdf = PDF::loadView('pdfs.budget', $data);
    return $pdf->setPaper('a4', 'portrait')->setWarnings(false)->stream();
    //  return $pdf->download('invoice.pdf');
});

Route::get('emails', function () {
    $dd = \App\Models\PavilionReservation::all();
    return $dd;
    $pavilion_reservation = PavilionReservation::with([
        'patient',
        'patient_reception.patient_reception_exams',
        'surgeon',
        'pavilion'
    ])->find(1);

    $hydraNewPavilionSchedule = new HydraNewPavilionScheduleDoctor($pavilion_reservation);
    $hydraNewPavilionSchedule->execute();

    return view('emails.essential', [
        'title' => 'Nueva reserva de pabellón',
        'data' => "
    <div class=''>Hola <b>Alejandro Isla</b>:</div>
    <div class='message'>
        <p>Hemos recibido exitosamente tu  reserva de pabellón <b>PAB-01</b> para el día <b>21-12-2021</b> de las <b>12:00</b> hasta las <b>17:30</b>
        </p>
        <table>
            <tbody>
                <tr>
                    <td><b>Pabellón</b></td>
                    <td>PAB-01</td>
                </tr>
                <tr>
                    <td><b>Fecha</b></td>
                    <td>21-12-2021</td>
                </tr>
                <tr>
                    <td><b>Hora</b></td>
                    <td>12:00 a 17:30</td>
                </tr>
                <tr>
                    <td><b>Paciente</b></td>
                    <td>Nombre de Paciente</td>
                </tr>
                <tr>
                    <td><b>Procedimientos</b></td>
                    <td>
                        <div>Procedimiento 1</div>
                        <div>Procedimiento 2</div>
                        <div>Procedimiento 3</div>
                    </td>
                </tr>
            </tbody>
        </table>
        <p>Gracias por confiar en Clínica Huinganal.</p>
    </div>
    "]);
});

Route::view('/{path?}/{pathTwo?}/{pathThree?}/{pathFour?}/{pathFive?}/{pathSix?}/', 'react');
