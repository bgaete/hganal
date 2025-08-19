<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Http\Requests\PatientReception\RequestPatientPreInscription;
use App\Models\PatientReception;
use App\Models\PatientReceptionExam;
use App\Models\PavilionReservation;
use Carbon\Carbon;
use Illuminate\Support\Facades\Date;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;
use App\Models\Patient;

class PatientReceptionPreInscriptionController extends Controller
{
    public function __construct()
    {
    }


    public function getByToken($token_pre_inscription): JsonResponse
    {
        try {
            $pavilion_reservation = PavilionReservation::with(['patient_reception.patient_reception_exams', 'pavilion', 'surgeon', 'patient'])->where('token_pre_inscription', $token_pre_inscription)->first();
            if ($pavilion_reservation) {
                return ApiResponse::Ok(['pavilion_reservation' => $pavilion_reservation]);
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(RequestPatientPreInscription $request): JsonResponse
    {
        try {
            $patientReception = PatientReception::where('pavilion_reservation_id', $request->pavilion_reservation_id)->first();

            if ($patientReception && $request->hasFile('files')) {
                \Storage::deleteDirectory('public/reception-patients/' . $patientReception->id);
                PatientReceptionExam::whereNull('patient_reception_id')->delete();
            }

            if ($patientReception) {
                $patientReception->delete();
            }

            $patientReception = PatientReception::create($request->all());
            $patientReception->pre_inscription_date_at = Carbon::now();
            $patientReception->save();
            $patient = Patient::find($request->patient_id);


            if ($patient) {
                $patient->id_number = $request->id_number;
                $patient->first_name = $request->first_name;
                $patient->last_name = $request->last_name;
                $patient->second_last_name = $request->second_last_name;
                $patient->phone_code = $request->phone_code;
                $patient->phone = $request->phone;
                $patient->contact_name = $request->contact_name;
                $patient->contact_phone_code = $request->contact_phone_code;
                $patient->contact_phone = $request->contact_phone;
                $patient->emergency_email = $request->emergency_email;
                $patient->save();
            }

        if ($patientReception) {

                if ($request->hasFile('files')) {
                    foreach ($request->file('files') as $key => $item_file) {
                        $patientReceptionExam = new PatientReceptionExam();
                        $ext = $item_file->getClientOriginalExtension();
                        $name = $item_file->getClientOriginalName();
                        $patientReceptionExam->file = $item_file->storeAs('public/reception-patients/' . $patientReception->id, $key . '.' . $ext);
                        $patientReceptionExam->name = $name;
                        $patientReceptionExam->patient_reception_id = $patientReception->id;
                        $patientReceptionExam->save();
                    }
                }

                $pavilionReservation = PavilionReservation::where('id', $request->pavilion_reservation_id)->first();
                $pavilionReservation->save();

                return ApiResponse::Ok(null, 'El paciente se ha recepcionado de forma exitosa.');
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }


}
