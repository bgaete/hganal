<?php


namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use App\Models\PavilionReservation;
use App\Models\Supply;
use App\Models\Surgeon;
use Carbon\Carbon;
use Core\Shared\Logic\Validations;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;
use Exception;

class PavilionReservationRequestController extends Controller
{


    public function __construct()
    {
    }


    public function store(Request $request): JsonResponse
    {
        // return ApiResponse::NoContent($request->all());
        try {

            $rules = [
                'patient.id_number' => 'required',
                'patient.email' => 'required',
                'patient.first_name' => 'required',
                'patient.phone' => 'required',
            ];

            if ($request->surgeon_id) {
                $rules += [
                    'surgeon.id_number' => 'required',
                    'surgeon.address' => 'required',
                    'surgeon.birthdate' => 'required',
                    'surgeon.email' => 'required',
                    'surgeon.first_name' => 'required',
                    'surgeon.last_name' => 'required',
                    'surgeon.phone' => 'required',
                ];
            }

            $messages = [
                'patient.id_number.required' => 'Debe ingresar el rut del paciente.',
                //                'patient.address.required' => 'Debe ingresar la dirección del paciente.',
                //                'patient.birthdate.required' => 'Debe ingresar la fecha de nacimiento del paciente.',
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
                $surgeon = $request->surgeon_id ? Surgeon::where('id', $request->surgeon_id)->first() : Surgeon::where('id_number', $request->surgeon['id_number'])->first();
                if ($surgeon) {
                    $surgeon->update($request->surgeon);
                } else {
                    $newSurgeon = [
                        'id_number' => $request->surgeon['id_number'],
                        'id_number_type' => $request->surgeon['id_number_type'],
                        'first_name' => $request->surgeon['first_name'],
                        'last_name' => $request->surgeon['last_name'],
                        'second_last_name' => $request->surgeon['second_last_name'],
                        'address' => $request->surgeon['address'],
                        'phone_code' => $request->surgeon['phone_code'],
                        'phone' => $request->surgeon['phone'],
                        'age' => $request->surgeon['age'],
                        'birthdate' => Carbon::parse($request->surgeon['birthdate']),
                        'email' => $request->surgeon['email'],
                        'password' => bcrypt(rand(1000, 9999))
                    ];

                    $surgeon = new Surgeon($newSurgeon);
                    $surgeon->save();
                }
                $validation = new Validations();
                if ($request->is_hospitalized && $request->request_type == 'BLOCK') {
                    $roomValidation = $validation->RoomValidation($request->room_type, $request->start_date, $request->end_date, $request->hospitalized_days);
                    if (!$roomValidation['isAvailable']) {
                        return ApiResponse::BadRequest(null, $roomValidation['message']);
                    }
                }

                foreach ($request->supplies as $supply) {
                    $_suppply = Supply::find($supply['id']);

                    if ($_suppply->stock < $supply['quantity']) {
                        return ApiResponse::BadRequest(null, 'No hay stock suficiente para el insumo ' . $_suppply->name);
                    }
                }

                foreach ($request->supplies as $supply) {
                    $_suppply = Supply::find($supply['id']);
                    $_suppply->stock = $_suppply->stock - $supply['quantity'];
                    $_suppply->save();
                }

                $pavilionReservation = PavilionReservation::create(array_merge($request->except('request_type'), [
                    'surgeon_id' => $surgeon->id,
                    'patient_id' => $patient->id,
                    'end_date_hospitalized' => $request->is_hospitalized ? Carbon::parse($request->end_date)->addDays(intVal($request->hospitalized_days) - 1) : null,
                    'request_date' => now(),
                    'reservation_status' => $request->request_type == 'BLOCK' ? PavilionReservation::REQUEST_STATUS['ACCEPTED'] : PavilionReservation::REQUEST_STATUS['CREATED'],
                    'is_block' => $request->request_type == 'BLOCK',
                ]));
                if ($pavilionReservation) {
                    return ApiResponse::JsonSuccess([
                        'pavilionReservation' => $pavilionReservation
                    ], 'Su solicitud ha sido procesada correctamente.', $pavilionReservation->reservation_status == 'ACCEPTED' ? 'Solicitud aceptada.' : 'Solicitud enviada.');
                }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se ha podido guardar el paciente.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors(), null, 'Error en la información ingresada');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError($exception->getMessage());
        }
    }
}
