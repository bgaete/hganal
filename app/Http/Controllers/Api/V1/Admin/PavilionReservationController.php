<?php


namespace App\Http\Controllers\Api\V1\Admin;


use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\PavilionReservation;
use App\Models\PavilionBudget;
use Carbon\Carbon;
use Core\PavilionReservation\Infrastructure\Controllers\GetByIdPavilionReservationController;
use Core\PavilionReservation\Infrastructure\Controllers\GetPavilionNotAvailableAllPavilionController;
use Core\PavilionReservation\Infrastructure\Controllers\GetPavilionNotAvailableAllPavilionRangeDateController;
use Core\PavilionReservation\Infrastructure\Controllers\GetPavilionReservationController;
use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;
use Core\PavilionReservation\Infrastructure\Controllers\GetPavilionNotAvailableController;
use Core\PavilionReservation\Infrastructure\Controllers\GetScheduleBlockController;
use Core\PavilionReservation\Infrastructure\Controllers\CancelPavilionReservationController;
use Core\PavilionReservation\Infrastructure\Controllers\GetAllSurgeonController;
use Core\Shared\Logic\Validations;
use App\Models\Patient;
use DateInterval;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\ReportReservationPrices;
use App\Models\Setting; 

class PavilionReservationController extends Controller
{

    private $repository;

    public function __construct(EloquentPavilionReservationRepository $repository)
    {
        $this->repository = $repository;
    }
    /**
     * Pavilion Reservations
     *
     * Returns a list of all pavilion request accepted, If everything is okay, you'll get a 200 OK response.
     *
     * @group Admin - Pavilion Reservations
     * @authenticated
     * @return JsonResponse
     */

    public function index(Request $request): JsonResponse
    {
        try {

            if ($request->has('start_date') && $request->has('end_date')) {
                $reservations = PavilionReservation::with([
                    'pavilion.clinic',
                    'surgeon.clinics',
                    'patient',
                    'patient_reception.patient_reception_exams'
                ])
                    ->whereBetween('start_date', [
                        Carbon::parse($request->start_date)->startOfDay(),
                        Carbon::parse($request->end_date)->endOfDay()
                    ])
                    ->orderBy('id', 'desc')
                    ->get();

                return ApiResponse::Ok([
                    'pavilion_reservations' => $reservations,
                ]);
            } else {
                $reservations = PavilionReservation::with([
                    'pavilion.clinic',
                    'surgeon.clinics',
                    'patient',
                    'patient_reception.patient_reception_exams'
                ])
                    ->whereBetween('start_date', [
                        Carbon::now()->subMonth()->startOfDay(),
                        Carbon::now()->addMonth()->endOfDay()
                    ])
                    ->orderBy('id', 'desc')
                    ->get();

                return ApiResponse::Ok([
                    'pavilion_reservations' => $reservations,
                ]);
            }

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }

    }

    public function getPavilionReservationAccept(): JsonResponse
    {
        try {
            $pavilion_reservations = new GetPavilionReservationController($this->repository);
            $reservations = $pavilion_reservations->getPavilionReservationAccepted();
            return ApiResponse::Ok([
                'pavilion_reservations' => $reservations,
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }

    }


    /**
     * Accept Pavilion Request
     *
     * Allow accept a pavilion request, If everything is okay, you'll get a 200 OK response.
     *
     * @group Admin - Pavilion Reservations
     * @authenticated
     * @bodyParam pavilion_reservation_id The id of the pavilion request.
     * @param Request $request
     * @return JsonResponse
     */

    public function accept(Request $request): JsonResponse
    {

        try {
            $pavilion_reservation = PavilionReservation::find($request->get('pavilion_reservation_id'));

            if (!$pavilion_reservation) {
                return ApiResponse::NotFound();
            }
            $validation = new Validations();
            $roomValidation = $validation->RoomValidation($pavilion_reservation->room_type, $pavilion_reservation->start_date, $pavilion_reservation->end_date, $pavilion_reservation->hospitalized_days);

            if (!$roomValidation['isAvailable']) {
                return ApiResponse::BadRequest(null, $roomValidation['message']);
            }
            $pavilion_reservation->reservation_status = PavilionReservation::REQUEST_STATUS['ACCEPTED'];
            $pavilion_reservation->reservation_status_message = $request->justification;

            if ($pavilion_reservation->save()) {

                //ADD JOB MAIL NOTIFY

                return ApiResponse::Ok(['pavilion_reservation' => $pavilion_reservation]);
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    public function activate(Request $request): JsonResponse
    {

        //        try {
        $pavilion_reservation = PavilionReservation::find($request->get('pavilion_reservation_id'));

        if (!$pavilion_reservation) {
            return ApiResponse::NotFound();
        }

        $pavilion_reservation->reservation_status = PavilionReservation::REQUEST_STATUS['CREATED'];
        $pavilion_reservation->reservation_status_message = $request->justification;

        if ($pavilion_reservation->save()) {

            //ADD JOB MAIL NOTIFY

            return ApiResponse::Ok(['pavilion_reservation' => $pavilion_reservation]);
        }
        return ApiResponse::BadRequest();
        //        } catch (Exception $exception) {
//            return ApiResponse::InternalServerError();
//        }

    }

    /**
     * Reject Pavilion Request
     *
     * Allow reject a pavilion request, If everything is okay, you'll get a 200 OK response.
     *
     * @group Admin - Pavilion Reservations
     * @authenticated
     * @bodyParam pavilion_reservation_id The id of the pavilion request.
     * @bodyParam reservation_status_message optional The message of the reject pavilion request.
     * @param Request $request
     * @return JsonResponse
     */

    public function reject(Request $request): JsonResponse
    {
        try {
            $pavilion_reservation = PavilionReservation::find($request->get('pavilion_reservation_id'));

            if (!$pavilion_reservation) {
                return ApiResponse::NotFound();
            }

            $pavilion_reservation->reservation_status = PavilionReservation::REQUEST_STATUS['REJECTED'];
            $pavilion_reservation->reservation_status_message = $request->justification;
            if ($pavilion_reservation->save()) {

                //ADD JOB MAIL NOTIFY

                return ApiResponse::Ok(['pavilion_reservation' => $pavilion_reservation]);
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    /**
     * Mark as paid Pavilion Request
     *
     * Allow reject a pavilion request, If everything is okay, you'll get a 200 OK response.
     *
     * @group Admin - Pavilion Reservations
     * @authenticated
     * @bodyParam pavilion_reservation_id The id of the pavilion request.
     * @bodyParam reservation_status_message optional The message of the reject pavilion request.
     * @param Request $request
     * @return JsonResponse
     */

    public function markAsPaid(Request $request): JsonResponse
    {
        try {
            $pavilion_reservation = PavilionReservation::find($request->get('pavilion_reservation_id'));

            if (!$pavilion_reservation) {
                return ApiResponse::NotFound();
            }

            $pavilion_reservation->is_paid = 1;
            $pavilion_reservation->reservation_status_message = $request->justification;
            if ($pavilion_reservation->save()) {
                return ApiResponse::Ok(['pavilion_reservation' => $pavilion_reservation]);
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    /**
     * Cancel Pavilion Request
     *
     * Allow cancel a pavilion request, If everything is okay, you'll get a 200 OK response.
     *
     * @group Admin - Pavilion Reservations
     * @authenticated
     * @bodyParam pavilion_reservation_id The id of the pavilion request.
     * @bodyParam reservation_status_message The message according to the status of the flag request.
     * @param Request $request
     * @return JsonResponse
     */

    public function cancel(Request $request): JsonResponse
    {
        try {
            $controller = new CancelPavilionReservationController($this->repository);
            if ($request->justification != null || $request->justification != '') {
                $cancel = $controller->__invoke($request->pavilion_reservation_id, $request->justification);
            } else {
                $cancel = $controller->__invoke($request->pavilion_reservation_id, '');
            }

            if ($cancel) {
                return ApiResponse::Ok(['pavilion_reservation' => $cancel]);
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }
    public function update(Request $request): JsonResponse
    {
        try {
            $rules = [
                'require_anesthetist_staff' => 'required',
                'is_hospitalized' => 'required',
                'hospitalized_days' => 'required',
                'is_biopsia' => 'required',
                'clinical_samples_quantity' => 'required',
                'patient.id_number' => 'required|string',
            ];
            $messages = [
                'require_anesthetist_staff.required' => 'Debe ingresar si requiere anestesista.',
                'is_hospitalized.required' => 'Debe ingresar si requiere hospitalización.',
                'hospitalized_days.required' => 'Debe ingresar el nombre del paciente.',
                'is_biopsia.required' => 'Debe ingresar si requiere biopsia.',
                'clinical_samples_quantity.required' => 'Debe ingresar el numero de celular del paciente.',
                'patient.id_number.required' => 'Debe ingresar el numero de cedula del paciente.',
            ];


            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {
                $pavilionReservation = PavilionReservation::find($request->id);

                $patientData = $request->patient;
                $patient = Patient::where('id_number', $patientData['id_number'])->first();

                if ($patient) {
                    $patient->update($patientData);
                } else {
                    $patient = Patient::create($patientData);
                }

                $pavilionReservation->patient_id = $patient->id;

                if ($pavilionReservation->is_paid) {
                    return ApiResponse::BadRequest([
                        'request' => $request->all()
                    ], 'No se puede editar una reserva que ya se encuentra pagada.');
                }
                $time_surgeon = $request->time_surgeon;
                list($hours, $minutes) = explode(':', $time_surgeon);
                $time_interval = DateInterval::createFromDateString("$hours hours + $minutes minutes");
                $start_date = Carbon::parse($pavilionReservation->start_date);
                $start_date->add($time_interval);
                $pavilionReservation->end_date = $start_date;
                $pavilionReservation = $pavilionReservation->update($request->except(['is_biopsia', 'id']));

                if ($pavilionReservation) {
                    return ApiResponse::JsonSuccess([
                        'pavilionReservation' => $pavilionReservation
                    ], 'Su solicitud ha sido actualizada correctamente.', 'Solicitud Editada');
                }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se han podido actualizar los datos.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors(), null, 'Error en la información ingresada');

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError($exception->getMessage());
        }
    }

    public function setAnesthetist(Request $request): JsonResponse
    {
        try {
            $pavilionReservation = PavilionReservation::find($request->pavilion_reservation_id);

            if (!$pavilionReservation) {
                return ApiResponse::NotFound();
            }

            $pavilionReservation->text_anesthetist_staff = $request->anesthetist;
            $pavilionReservation->save();
            return ApiResponse::Ok(['pavilionReservation' => $pavilionReservation]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getAllScheduleNotAvailable(Request $request): JsonResponse
    {
        try {
            $controller = new GetPavilionNotAvailableController($this->repository);
            return ApiResponse::Ok(['schedulePavilion' => $controller->__invoke($request->input('id'), $request->input('date'), $request->input('pavilion_id'), $request->input('surgeon_id') ?? -1)]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function getAllScheduleNotAvailableAllPavilion(Request $request): JsonResponse
    {
        try {

            $controller = new GetPavilionNotAvailableAllPavilionController($this->repository);
            return ApiResponse::Ok(['schedulePavilion' => $controller->__invoke($request->input('id'), $request->input('date'), $request->input('surgeon_id') ?? -1)]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function getAllScheduleNotAvailableAllPavilionRangeDate(Request $request): JsonResponse
    {
        try {

            $controller = new GetPavilionNotAvailableAllPavilionRangeDateController($this->repository);
            return ApiResponse::Ok(['schedulePavilion' => $controller->__invoke($request->input('id'), $request->input('start_date'), $request->input('end_date'), $request->input('surgeon_id') ?? -1)]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }


    public function saveEventScheduleReservation(Request $request): JsonResponse
    {
        try {

            $pavilionReservation = PavilionReservation::find($request->id);
            $pavilionReservation->start_date = $request->start_date;
            $pavilionReservation->end_date = $request->end_date;
            $pavilionReservation->pavilion_id = $request->pavilion_id;
            $pavilionReservation->end_date_hospitalized = $pavilionReservation->is_hospitalized ? Carbon::parse($request->end_date)->addDays(intVal($pavilionReservation->hospitalized_days) - 1) : null;

            $pavilionReservation->save();
            return ApiResponse::Ok(['scheduleSurgeonBlock' => $pavilionReservation]);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function deleteEventScheduleReservation(Request $request): JsonResponse
    {
        try {
            $pavilionReservation = PavilionReservation::find($request->id);
            $pavilionReservation->pavilion_id = null;
            $time_surgeon = $pavilionReservation->time_surgeon;
            list($hours, $minutes) = explode(':', $time_surgeon);
            $time_interval = DateInterval::createFromDateString("$hours hours + $minutes minutes");
            $start_date = Carbon::parse($pavilionReservation->start_date);
            $start_date->add($time_interval);
            $pavilionReservation->end_date = $start_date;
            $pavilionReservation->save();
            return ApiResponse::Ok(['scheduleSurgeonBlock' => $pavilionReservation]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getPavilionReservation($id): JsonResponse
    {
        try {

            $response = PavilionReservation::with([
                'pavilion.clinic',
                'surgeon.clinics',
                'patient',
                'patient_reception.patient_reception_exams'
            ])->find($id);

            return ApiResponse::Ok(['pavilionReservation' => $response]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function exportExcel()
    {
        try {
            $reservations = PavilionBudget::with(['patient', 'surgeon'])
            ->whereBetween('budget_date', [
                Carbon::now()->startOfYear()->startOfDay(),
                Carbon::now()->endOfDay(),
            ])
            ->get(); 

            $config = Setting::where('key', 'PRICE_CLINICAL_SAMPLES')->first();
            $response = [];
            foreach ($reservations as $reservation) {
                $supplies = '';
                $biopsies = 0;
                $procedures = json_decode($reservation->procedures, true);
                $prices = json_decode($reservation->price, true);

                if (isset($prices['supplies']) || $prices['supplies'] != null) {
                        
                    $tempSupplies = $prices['supplies'];
                    if(is_array($tempSupplies) && count($tempSupplies) > 0) {
                        foreach ($tempSupplies as $supply) {
                            $supplies .= $supply['description'] . ' - $' . $supply['price'] . ' - cant.' . $supply['quantity'] . ", |  \n";
                        }
                    } else {
                        $supplies = '-';
                    } 
                }
                
                $total = 0;
                if(isset($prices['totals'])){
                    $total = $prices['totals']['total'] ?? 0;
                    if(isset($prices['totals']['total_clinical_samples_prices']) && $prices['totals']['total_clinical_samples_prices'] != null) {
                        $biopsies = ($prices['totals']['total_clinical_samples_prices'] / $config->value);
                    }
                }

                

                Log::info('reservation', [$reservation]);
                

                $procedureNames = collect($procedures)->pluck('name')->toArray();
                $rut = '';

                if (isset($reservation->patient)) {
                    $p = json_decode($reservation->patient);
                    $fullName = trim($p->first_name);
                    $rut = $p->id_number ?? '';
            
                    if (strpos($fullName, ' ') === false) {
                        if (!empty($p->last_name)) {
                            $fullName .= ' ' . $p->last_name;
                        }
                        if (!empty($p->second_last_name)) {
                            $fullName .= ' ' . $p->second_last_name;
                        }
                    }
                    $fullName = mb_strtoupper($fullName, 'UTF-8');
                } else {
                    $fullName = '';
                }

                if (isset($reservation->surgeon)) {
                    $s = json_decode($reservation->surgeon);
                    $fullSurgeon = trim($s->first_name);
                    if (strpos($fullSurgeon, ' ') === false) {
                        if (!empty($s->last_name)) {
                            $fullSurgeon .= ' ' . $s->last_name;
                        }
                        if (!empty($s->second_last_name)) {
                            $fullSurgeon .= ' ' . $s->second_last_name;
                        }
                    }
        
                    $fullSurgeon = mb_strtoupper($fullSurgeon, 'UTF-8');
                } else {
                    $fullSurgeon = '';
                }
                                
                $response[] = [
                    'id'    => $reservation->id,
                    'date'  => Carbon::parse($reservation->budget_date)->format('d/m/Y'),
                    'total' => $total,
                    'procedure' => implode(', ', $procedureNames), 
                    'rut' => $rut,
                    'patient' => $fullName,
                    'surgeon' => $fullSurgeon,
                    'is_hospitalized' => $reservation->is_hospitalized ? 'SI' : 'NO',
                    'hospitalized_days' => $reservation->hospitalized_days > 0 ? $reservation->hospitalized_days : '-',
                    'room_type' => $reservation->room_type ? ($reservation->room_type == 'SHARED' ? 'COMPARTIDO' : 'INDIVIDUAL') : '-',
                    'biopsies' => $biopsies,
                    'supplies' => $supplies,
                    //'clinic' => $reservation->pavilion['clinic']['name'] ?? '',
                    //'pavilion' => $reservation->pavilion['name'] ?? '',
                ];
            }

            //dd($response);

            return Excel::download(new ReportReservationPrices($response), 'Presupuestos Huinganal.xlsx');
        } catch (Exception $e) {
            return ApiResponse::InternalServerError($e->getMessage());
        }
    }


}
