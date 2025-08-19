<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\SurgeonTeam;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;

class SurgeonTeamController
{
    public function index(): \Illuminate\Http\JsonResponse
    {
        try {
            $surgeon_id = 1;

            $surgeon_teams = SurgeonTeam::where('surgeon_id', $surgeon_id)->get();
            return ApiResponse::Ok(['surgeon_teams' => $surgeon_teams]);
        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function store(Request $request): \Illuminate\Http\JsonResponse
    {
        try {

            $surgeon_id = 1;

            $rules = [];
            $messages = [];
            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {
                $surgeon_team = new SurgeonTeam(array_merge($request->all(), ['surgeon_id', $surgeon_id]));
                if ($surgeon_team->save()) {
                    return ApiResponse::Ok([
                        'surgeon_team' => $surgeon_team
                    ]);
                }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se ha podido guardar el profesional.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors());

        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function update(Request $request): \Illuminate\Http\JsonResponse
    {
        try {

            $surgeon_id = 1;

            $rules = [];
            $messages = [];
            $validator = Validator::make($request->all(), $rules, $messages);

            $surgeon_team = SurgeonTeam::find($request->id);

            if (!$surgeon_team) {
                return ApiResponse::NotFound([
                    'request' => $request->all()
                ]);
            }

            if ($validator->passes()) {
                if ($surgeon_team->update(array_merge($request->all(), ['surgeon_id', $surgeon_id]))){
                    return ApiResponse::Ok([
                        'surgeon_team' => $surgeon_team
                    ]);
            }
                return ApiResponse::BadRequest([
                    'request' => $request->all()
                ], 'No se ha podido guardar el profesional.');
            }

            return ApiResponse::JsonFieldValidation($validator->errors());

        } catch (\Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }
}
