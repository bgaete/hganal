<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Http\Requests\PatientReception\RequestPatientReception;
use App\Models\PatientReception;
use App\Models\PatientReceptionExam;
use App\Models\PavilionReservation;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;
use App\Models\Patient;
use App\Http\Requests\Patient\RequestStorePatient;
use App\Http\Requests\Patient\RequestUpdatePatient;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\Patients;
use App\Http\Controllers\Api\V1\Admin\ApiLaurusController;

class PatientReceptionController extends Controller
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
            $patientReception = PatientReception::where('pavilion_reservation_id', $request->pavilion_reservation_id)->first();

            if ($patientReception && $request->hasFile('files')) {
                \Storage::deleteDirectory('public/reception-patients/' . $patientReception->id);
                PatientReceptionExam::whereNull('patient_reception_id')->delete();
            }

            if ($patientReception) {
                $patientReception->delete();
            }

            $patientReception = PatientReception::create($request->all());
            $patient = Patient::find($request->patient_id);


            if ($patient) {
                $patient->update($request->all());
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
                $pavilionReservation->reservation_status = 'PATIENT_RECEIVED';
                $pavilionReservation->save();

                // CREATE Postoperative
                $postoperative = new Postoperative();
                $postoperative->pavilion_reservation_id = $request->pavilion_reservation_id;
                $postoperative->save();

                // conexión a laurus
                $laurus = new ApiLaurusController();
                $getToken = $laurus->obtenerToken();
                $token = json_decode(json_encode($getToken), true)[1]['token'];
                $attributes = json_decode(json_encode($patient), true);
                $laurus->storePatient($attributes, $token);

                return ApiResponse::Ok(null, 'El paciente se ha recepcionado de forma exitosa.');
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(RequestUpdatePatient $request): JsonResponse
    {
        try {
            $patientReception = PatientReception::with('pavilion_reservation')->find($request->id);
            $patient = Patient::find($patientReception->pavilion_reservation->patient_id);

            if ($patient) {
                $patient->update($request->all());
            }
            if ($patientReception->update($request->except(['files']))) {

                if ($request->hasFile('files')) {
                    \Storage::deleteDirectory('public/reception-patients/' . $patientReception->id);
                    PatientReceptionExam::where('patient_reception_id', $patientReception->id)->delete();
                    foreach ($request->file('files') as $key => $item_file) {
                        $patientReceptionExam = new PatientReceptionExam();
                        $ext = $item_file->getClientOriginalExtension();
                        $name = $item_file->getClientOriginalName();
                        $patientReceptionExam->file = $item_file->storeAs('public/reception-patients/' . $patientReception->id, $key . '.' . $ext);
                        $patientReceptionExam->name = $patientReception->$name;
                        $patientReceptionExam->patient_reception_id = $patientReception->id;
                        $patientReceptionExam->save();
                    }
                }

                $pavilionReservation = PavilionReservation::where('id', $request->pavilion_reservation_id)->first();
                $pavilionReservation->reservation_status = 'PATIENT_RECEIVED';
                $pavilionReservation->save();

                // conexión a laurus
                $laurus = new ApiLaurusController();
                $getToken = $laurus->obtenerToken();
                $token = json_decode(json_encode($getToken), true)[1]['token'];
                $attributes = json_decode(json_encode($patient), true);
                $laurus->storePatient($attributes, $token);

                return ApiResponse::Ok(null, 'El paciente se ha actualizado exitosamente.');
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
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
