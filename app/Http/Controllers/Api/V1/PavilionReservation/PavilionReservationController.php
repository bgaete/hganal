<?php


namespace App\Http\Controllers\Api\V1\PavilionReservation;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\Patient;
use App\Models\PavilionBudget;
use App\Models\PavilionReservation;
use App\Models\Procedure;
use App\Models\Room;
use App\Models\Surgeon;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Core\Shared\Logic\Validations;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Willywes\ApiResponse\ApiResponse;

class PavilionReservationController extends Controller
{
    private $pavilionReservationController;

    public function __construct(\Core\PavilionReservation\Infrastructure\Controllers\PavilionReservationController $pavilionReservationController)
    {
        $this->pavilionReservationController = $pavilionReservationController;
    }

    /**
     * @return JsonResponse
     */
    public function resources(): JsonResponse
    {

        return $this->pavilionReservationController->resources();

    }

    public function pavilionSchedulesWeekly(Request $request): JsonResponse
    {

        return $this->pavilionReservationController->pavilionSchedulesWeekly($request->surgeon_id, $request->date);
    }

    public function findPatientByIdNumber(Request $request): JsonResponse
    {
        try {
            $response = $this->pavilionReservationController->findPatientByIdNumber($request->id_number);
            if (!$response) {
                return ApiResponse::JsonError();
            }
            return ApiResponse::Ok(['patient' => $response]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function surgeonTeamBySurgeonId(Request $request): JsonResponse
    {
        return $this->pavilionReservationController->surgeonTeamBySurgeonId($request->surgeon_id);
    }

    public function getRecommendedMinimumClinicalSamples(Request $request): JsonResponse
    {
        try {
            $clinicalSamples = Procedure::whereIn('id', array_column($request->procedures_ids, 'id'))
                                ->sum('recommended_minimum_clinical_samples');
            return ApiResponse::Ok(['clinicalSamples' => $clinicalSamples]);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    public function store(Request $request): JsonResponse
    {
//        try {

            $rules = [
                'patient.id_number' => 'required',
                'patient.address' => 'required',
                // 'patient.birthdate' => 'required',
                'patient.email' => 'required',
                'patient.first_name' => 'required',
                // 'patient.last_name' => 'required',
                // 'patient.phone' => 'required',
                // 'patient.second_last_name' => 'required',
            ];
            $messages = [
                'patient.id_number.required' => 'Debe ingresar el rut del paciente.',
                'patient.address.required' => 'Debe ingresar la dirección del paciente.',
                'patient.birthdate.required' => 'Debe ingresar la fecha de nacimiento del paciente.',
                'patient.email.required' => 'Debe ingresar el email del paciente.',
                'patient.first_name.required' => 'Debe ingresar el nombre del paciente.',
                'patient.phone.required' => 'Debe ingresar el número de celular del paciente.',
            ];


            $validator = Validator::make($request->all(), $rules, $messages);
            Log::info($validator->passes());
            if ($validator->passes()) {

                if ($request->require_anesthetist_staff == 1) {
                    foreach ($request->surgeon_team as $item_surgeon_team) {
                        if ($item_surgeon_team['role'] == "Anestesista") {
                            return ApiResponse::JsonError(null, 'No puede seleccionar un anestesista de su equipo si solicito uno de staff.', 'Error con el anestesista.');
                        }
                    }
                }

                $patient = Patient::where('id_number', $request->patient['id_number'])->first();
                if ($patient) {
                    $patient->update($request->patient);
                } else {
                    $patient = new Patient($request->patient);
                    $patient->save();
                }

                $validation = new Validations();
                if($request->is_hospitalized && $request->request_type == 'BLOCK'){
                    $roomValidation = $validation->RoomValidation($request->room_type, $request->start_date, $request->end_date, $request->hospitalized_days);
                    if(!$roomValidation['isAvailable']){
                        return ApiResponse::BadRequest(null, $roomValidation['message']);
                    }
                }


                $pavilionReservation = PavilionReservation::create(array_merge($request->except('request_type'), [
                    'surgeon_id' => $request->surgeon_id,
                    'patient_id' => $patient->id,
                    'request_date' => now(),
                    'end_date_hospitalized' =>$request->is_hospitalized ? Carbon::parse($request->end_date)->addDays(intVal($request->hospitalized_days) - 1)  : null,
                    'reservation_status' => $request->request_type == 'BLOCK' ? PavilionReservation::REQUEST_STATUS['ACCEPTED'] : PavilionReservation::REQUEST_STATUS['CREATED'],
                    'is_block' => $request->request_type == 'BLOCK'
                ]));
                if ($pavilionReservation) {
                    return ApiResponse::JsonSuccess([
                        'pavilionReservation' => $pavilionReservation
                    ], 'Su solicitud ha sido procesada correctamente.', $pavilionReservation->reservation_status ==  'ACCEPTED' ? 'Solicitud aceptada.' : 'Solicitud enviada.');
                }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se ha podido guardar el paciente.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors(), null, 'Error en la información ingresada');

//        } catch (Exception $exception) {
//            return ApiResponse::InternalServerError($exception->getMessage());
//        }
    }



//    public function destroy($id): JsonResponse
//    {
//        try {
//            $controller = new DeletePavilionReservationController($this->repository);
//            return ApiResponse::Ok(['Pavilion_reservation' => $controller->__invoke(intval($id))]);
//        } catch (Exception $exception) {
//            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
//        }
//    }

    public function generateBudget(Request $request)
    {
        try {

            $rules = [
                'patient.id_number' => 'required',
                'patient.address' => 'required',
                'patient.birthdate' => 'required',
                'patient.email' => 'required',
                'patient.first_name' => 'required',
                'patient.phone' => 'required',
                'surgeon.id_number' => 'required',
                'surgeon.address' => 'required',
                'surgeon.birthdate' => 'required',
                'surgeon.email' => 'required',
                'surgeon.first_name' => 'required',
                'surgeon.last_name' => 'required',
                'surgeon.phone' => 'required',
            ];
            $messages = [
                'patient.id_number.required' => 'Debe ingresar el rut del paciente.',
                'patient.address.required' => 'Debe ingresar la dirección del paciente.',
                'patient.birthdate.required' => 'Debe ingresar la fecha de nacimiento del paciente.',
                'patient.email.required' => 'Debe ingresar el email del paciente.',
                'patient.first_name.required' => 'Debe ingresar el nombre del paciente.',
                'patient.last_name.required' => 'Debe ingresar el segundo nombre del paciente.',
                'patient.phone.required' => 'Debe ingresar el numero de celular del paciente.',
                'patient.second_last_name.required' => 'Debe ingresar el segundo nombre del paciente.',
                'surgeon.id_number.required' => 'Debe ingresar el rut del cirujano.',
                'surgeon.address.required' => 'Debe ingresar la dirección del cirujano.',
                'surgeon.birthdate.required' => 'Debe ingresar la fecha de nacimiento del cirujano.',
                'surgeon.email.required' => 'Debe ingresar el email del cirujano.',
                'surgeon.first_name.required' => 'Debe ingresar el nombre del cirujano.',
                'surgeon.last_name.required' => 'Debe ingresar el segundo nombre del cirujano.',
                'surgeon.phone.required' => 'Debe ingresar el numero de celular del cirujano.',
                'surgeon.second_last_name.required' => 'Debe ingresar el segundo nombre del cirujano.',
            ];


            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {

                $budget = new PavilionBudget();
                $budget->id = uniqid() . date('YmdHis');
                $budget->budget_date = now();
                $budget->start_date = $request->start_date;
                $budget->clinical_samples_quantity = $request->clinical_samples_quantity;
                $budget->end_date = $request->end_date;
                $budget->room_type = $request->room_type;
                $budget->hospitalized_days = $request->hospitalized_days;
                $budget->is_hospitalized = $request->is_hospitalized;
                $budget->require_anesthetist_staff = $request->require_anesthetist_staff;
                $budget->patient = $request->patient;
                $budget->price = $request->price;
                $budget->procedures = $request->procedures;
                $budget->surgeon = $request->surgeon;
                ;
                $data = [
                    'type' => 'pdf',
                    'budget' => $budget->toArray(),
                    'room' => $budget->room_type ? Room::where('type',$budget->room_type)->get()->first() : null,
                    'template' => 'reservation',
                ];

                $pdf = PDF::loadView('pdfs.budget', $data);

                return $pdf->setPaper('a4', 'portrait')->setWarnings(false)->stream('solicitud-de-agendamiento-' . $budget->id . '.pdf');
            } else {
                return ApiResponse::JsonFieldValidation($validator->errors(), null, 'Error en la información ingresada');
            }
        } catch (Exception $exception) {
            return null;
        }
    }

}
