<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Http\Requests\PatientReception\RequestPatientReception;
use App\Models\PavilionReservation;
use App\Models\Procedure;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;

use App\Models\Postoperative;
use Facade\FlareClient\Api;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PavilionReservationToConfirmationController extends Controller
{
    public function __construct()
    {
        //        $this->middleware(['auth:admin-api']);
    }

    public function index($reservation_status): JsonResponse
    {

        try {
            $pavilion_reservations = PavilionReservation::with(['patient_reception.patient_reception_exams', 'pavilion', 'surgeon', 'patient'])->where('reservation_status', $reservation_status)
                ->orderBy('start_date', 'asc')->get();
            return ApiResponse::Ok(['pavilion_reservations' => $pavilion_reservations]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function procedures(): JsonResponse
    {
        try {
            $procedures = Procedure::where('is_active', 1)
                ->orderBy('procedure_category_id', 'asc')
                ->get();
            return ApiResponse::Ok(['procedures' => $procedures]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $pavilion_reservation = PavilionReservation::with(['patient_reception.patient_reception_exams', 'pavilion', 'surgeon', 'patient'])->find($id);
            if ($pavilion_reservation) {
                return ApiResponse::Ok(['pavilion_reservation' => $pavilion_reservation]);
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(RequestPatientReception $request): JsonResponse
    {
        try {
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request): JsonResponse
    {

        $rules = [
            'arsenalero' => 'required',
            'nurse' => 'required',
            'tens_pavilion' => 'required',
            'tens_anesthetist' => 'required',
            'pavilion_entry_date' => 'required',
            'anesthesia_start_date' => 'required',
            'surgery_start_date' => 'required',
            'surgery_end_date' => 'required',
            'duration_surgery' => 'required',
            'is_biopsy' => 'required',
            'recovery_entry_date' => 'required',
            'recovery_departure_date' => 'required',
            'transfer' => 'required',
            'complications' => 'required',
            'anesthesia_type' => 'required',
            'surgery_type' => 'required',
            'record_responsible' => 'required',
            'days_hospitalized' => 'required',
        ];

        $messages = [
            'arsenalero.required' => 'El arsenalero es requerido',
            'nurse.required' => 'La enfermera es requerida',
            'tens_pavilion.required' => 'El TENS de pabellón es requerido',
            'tens_anesthetist.required' => 'El TENS de anestesista es requerido',
            'pavilion_entry_date.required' => 'La fecha de ingreso a pabellón es requerida',
            'anesthesia_start_date.required' => 'La fecha de inicio de anestesia es requerida',
            'surgery_start_date.required' => 'La fecha de inicio de cirugía es requerida',
            'surgery_end_date.required' => 'La fecha de término de cirugía es requerida',
            'duration_surgery.required' => 'La duración de cirugía es requerida',
            'is_biopsy.required' => 'La biopsia es requerida',
            'recovery_entry_date.required' => 'La fecha de ingreso a recuperación es requerida',
            'recovery_departure_date.required' => 'La fecha de salida de recuperación es requerida',
            'transfer.required' => 'El traslado es requerido',
            'complications.required' => 'Las complicaciones son requeridas',
            'anesthesia_type.required' => 'El tipo de anestesia es requerido',
            'surgery_type.required' => 'El tipo de cirugía es requerido',
            'record_responsible.required' => 'El responsable de registro es requerido',
            'days_hospitalized.required' => 'Los días hospitalizados son requeridos',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return ApiResponse::JsonFieldValidationError($validator->errors());
        }

        try {

            DB::beginTransaction();

            $pavilionReservation = PavilionReservation::find($request->id);
            $pavilionReservation->start_date_request = $pavilionReservation->start_date;
            $pavilionReservation->end_date_request = $pavilionReservation->end_date;
            $pavilionReservation->start_date = $request->date . ' ' . $request->start_date;
            $pavilionReservation->end_date = $request->date . ' ' . $request->end_date;
            $pavilionReservation->procedures_request = $pavilionReservation->procedures;
            $pavilionReservation->procedures = json_decode($request->procedures);
            $pavilionReservation->price_request = $pavilionReservation->price;
            $pavilionReservation->price = json_decode($request->prices);
            $pavilionReservation->total = $request->total;
            $pavilionReservation->reservation_status = 'SURGERY_PERFORMED';

            // se agregan campos según excel planilla pacientes

            if ($request->surgeon_id) {
                $pavilionReservation->surgeon_id = $request->surgeon_id;
            }

            if ($pavilionReservation->save()) {

                $form = Postoperative::where('pavilion_reservation_id', $pavilionReservation->id)->first();
                $form->arsenalero = $request->arsenalero;
                $form->nurse = $request->nurse;
                $form->tens_pavilion = $request->tens_pavilion;
                $form->tens_anesthetist = $request->tens_anesthetist;
                $form->pavilion_entry_date = $request->pavilion_entry_date;
                $form->anesthesia_start_date = $request->anesthesia_start_date;
                $form->surgery_start_date = $request->surgery_start_date;
                $form->surgery_end_date = $request->surgery_end_date;
                $form->duration_surgery = $request->duration_surgery;
                $form->is_biopsy = $request->is_biopsy;
                $form->recovery_entry_date = $request->recovery_entry_date;
                $form->recovery_departure_date = $request->recovery_departure_date;
                $form->transfer = $request->transfer;
                $form->complications = $request->complications;
                $form->anesthesia_type = $request->anesthesia_type;
                $form->surgery_type = $request->surgery_type;
                $form->record_responsible = $request->record_responsible;
                $form->days_hospitalized = $request->days_hospitalized;
                $form->pavilion_reservation_id = $pavilionReservation->id;
                $form->entry_at = now(); // fecha de ingreso a post operatorio importantísimo

                if ($form->save()) {
                    DB::commit();
                    return ApiResponse::Ok(null, 'El pabellón se ha marcado como realizada de forma exitosa..');
                }
            }
            DB::rollBack();
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            DB::rollBack();
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }


    public function export()
    {
        try {
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
