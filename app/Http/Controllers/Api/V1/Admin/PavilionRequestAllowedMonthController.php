<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\PavilionRequestAllowedMonth;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Facade\FlareClient\Api;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PavilionRequestAllowedMonthController extends Controller
{
    public function index()
    {
        $months = PavilionRequestAllowedMonth::get();
        return ApiResponse::Ok(['months' => $months]);
    }

    public function addMonth(Request $request)
    {
        try {
            $rules = [
                'month' => 'required',
            ];

            $messages = [
                'month.required' => 'El campo mes es requerido',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidationError($validator->errors());
            }

            $month = PavilionRequestAllowedMonth::where('month', $request->month)->first();

            if ($month) {
                return ApiResponse::JsonFieldValidationError(['month' => ['El mes ya existe']]);
            }

            $month = new PavilionRequestAllowedMonth();
            $month->month = $request->month;
            if ($month->save()) {
                return ApiResponse::Ok(['month' => $month], 'Mes agregado correctamente');
            }

            return ApiResponse::InternalServerError('Error al guardar');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function removeMonth(Request $request)
    {
        try {
            $rules = [
                'month' => 'required',
            ];

            $messages = [
                'month.required' => 'El campo mes es requerido',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidationError($validator->errors());
            }

            $month = PavilionRequestAllowedMonth::where('month', $request->month)->first();

            if ($month) {
                if (DB::table('pavilion_request_allowed_months')->where('month', $request->month)->delete()) {
                    return ApiResponse::Ok([], 'Mes eliminado correctamente');
                }
                return ApiResponse::InternalServerError('Error al eliminar');
            }

            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
