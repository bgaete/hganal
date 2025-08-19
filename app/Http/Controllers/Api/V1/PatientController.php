<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;

class PatientController extends Controller
{
    public function index(): \Illuminate\Http\JsonResponse
    {
        try {
            $patients = Patient::all();
            return ApiResponse::Ok(['patients' => $patients]);
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    public function store(Request $request): \Illuminate\Http\JsonResponse
    {
        try {

            $rules = [];
            $messages = [];
            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {
                $patient = new Patient($request->all());
                if ($patient->save()) {
                    return ApiResponse::Ok([
                        'patient' => $patient
                    ]);
                }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se ha podido guardar el paciente.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors());

        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function update(Request $request): \Illuminate\Http\JsonResponse
    {
        try {

            $rules = [];
            $messages = [];
            $validator = Validator::make($request->all(), $rules, $messages);

            $patient = Patient::find($request->id);

            if (!$patient) {
                return ApiResponse::NotFound([
                    'request' => $request->all()
                ]);
            }

            if ($validator->passes()) {
                if ($patient->update($request->all())) {
                    return ApiResponse::Ok([
                        'patient' => $patient
                    ]);
                }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se ha podido guardar el paciente.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors());

        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

}
