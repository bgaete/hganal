<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\Procedure;
use App\Models\ProcedureCategory;
use App\Models\Surgery;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;

class ProcedureController extends Controller
{
    public function index()
    {
        try {
            $procedures = Procedure::with(['procedure_category'])->get();
            return ApiResponse::Ok(['procedures' => $procedures]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function create(Request $request)
    {
        try {
            $procedure_categories = ProcedureCategory::all();
            $procedures_combined = Surgery::where('is_active',1)->get();
            return ApiResponse::Ok(
                [
                    'procedure_categories' => $procedure_categories,
                    'procedures_combined' => $procedures_combined
                ]
            );
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
    public  function defaultBiopsy(Request $request){
        try {
            $procedure = Procedure::find($request->id);

            if (!$procedure) {
                return ApiResponse::JsonError(null, 'Procedimiento no encontrado.');
            }

            $procedure->is_default_biopsy = $request->is_default_biopsy;

            if ($procedure->save()) {
                return ApiResponse::JsonSuccess(['procedure' => $procedure], 'Default biopsia ' . ($request->active ? ' activado ' : ' desactivado ') . ' correctamente.');
            }
            return ApiResponse::JsonError(null, 'No se ha podido activar/desactivar el default biopsia del procedimiento.');

        } catch (\Exception $exception) {
            return ApiResponse::JsonError(null, 'Exception ' . $exception->getMessage());
        }
    }
    public  function active(Request $request){
        try {
            $procedure = Procedure::find($request->id);

            if (!$procedure) {
                return ApiResponse::JsonError(null, 'Procedimiento no encontrado.');
            }

            $procedure->is_active = $request->active;

            if ($procedure->save()) {
                return ApiResponse::JsonSuccess(['procedure' => $procedure], 'Procedimiento ' . ($request->active ? ' activado ' : ' desactivado ') . ' correctamente.');
            }
            return ApiResponse::JsonError(null, 'No se ha podido activar/desactivar el procedimiento.');

        } catch (\Exception $exception) {
            return ApiResponse::JsonError(null, 'Exception ' . $exception->getMessage());
        }
    }
    public function store(Request $request)
    {

        try {

            $rules = [
                'procedure_category_id' => 'required',
                'code' => 'required',
                'time_block' => 'required',
                'name' => 'required',
                'abbreviation' => 'required',
            ];

            $messages = [
                'procedure_category_id.required' => 'Debe ingresar una categoría',
                'code.required' => 'Debe ingresar un código',
                'time_block.required' => 'Debe ingresar un tiempo',
                'name.required' => 'Debe ingresar un nombre',
                'abbreviation.required' => 'Debe ingresar una abreviación'
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }
            $surgeries = json_decode($request->surgeries);
            $procedure = new Procedure();
            $procedure->code = $request->code;
            $procedure->time_block = $request->time_block;
            $procedure->name = $request->name;
            $procedure->abbreviation = $request->abbreviation;
            $procedure->price_anesthetist = $request->price_anesthetist ? floatval($request->price_anesthetist) : null;
            $procedure->price_hospitalization_ambulatory = $request->price_hospitalization_ambulatory ? floatval($request->price_hospitalization_ambulatory) : null;
            $procedure->price_hospitalization_night_shared = $request->price_hospitalization_night_shared ? floatval($request->price_hospitalization_night_shared) : null;
            $procedure->price_hospitalization_night_individual = $request->price_hospitalization_night_individual ? floatval($request->price_hospitalization_night_individual) : null;
            $procedure->recommended_minimum_clinical_samples = intval($request->recommended_minimum_clinical_samples ?? 0);
            $procedure->is_active = 1;
            $procedure->procedure_category_id = json_decode($request->procedure_category_id)->value;
            $procedure->is_default_biopsy = 0;
            $procedure->is_visible = $request->is_visible;

            if(count($surgeries) > 0){
                $procedure->surgeries()->sync(array_column($surgeries, 'value') );
            }else{
                $surgery = new Surgery();
                $surgery->name = $request->name;
                $surgery->code = $request->code;
                $surgery->iso = $request->abbreviation;
                $surgery->save();
                $procedure->save();
                $procedure->surgeries()->sync(array($surgery->id));
            }

            if ($procedure->save()) {
                return ApiResponse::Ok(['procedure' => $procedure]);
            }
            return ApiResponse::BadRequest(['request' => $request->all()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
    public function edit($id)
    {
        try {
            $procedure = Procedure::with('procedure_category','surgeries')->find($id);

            if (!$procedure) {
                return ApiResponse::NotFound();
            }

            $procedure_categories = ProcedureCategory::all();
            $procedures_combined = Surgery::where('is_active',1)->get();

            return ApiResponse::Ok([
                'procedure' => $procedure,
                'procedure_categories' => $procedure_categories,
                'procedures_combined' => $procedures_combined
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id)
    {
        try {
            $procedure = Procedure::find($id);

            if (!$procedure) {
                return ApiResponse::NotFound();
            }


            return ApiResponse::Ok([
                'procedure' => $procedure,
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id){
        try {
            $rules = [
                'procedure_category_id' => 'required',
                'code' => 'required',
                'time_block' => 'required',
                'name' => 'required',
                'abbreviation' => 'required',
            ];

            $messages = [
                'procedure_category_id.required' => 'Debe ingresar una categoría',
                'code.required' => 'Debe ingresar un código',
                'time_block.required' => 'Debe ingresar un tiempo',
                'name.required' => 'Debe ingresar un nombre',
                'abbreviation.required' => 'Debe ingresar una abreviación'
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidation($validator->errors());
            }

            $procedure = Procedure::find($id);

            if (!$procedure) {
                return ApiResponse::NotFound();
            }
            
            $surgeries = json_decode($request->surgeries);

            $procedure->code = $request->code;
            $procedure->time_block = $request->time_block;
            $procedure->name = $request->name;
            $procedure->abbreviation = $request->abbreviation;
            $procedure->price_anesthetist = $request->price_anesthetist ? floatval($request->price_anesthetist) : null;
            $procedure->price_hospitalization_ambulatory = $request->price_hospitalization_ambulatory ? floatval($request->price_hospitalization_ambulatory) : null;
            $procedure->price_hospitalization_night_shared = $request->price_hospitalization_night_shared ? floatval($request->price_hospitalization_night_shared) : null;
            $procedure->price_hospitalization_night_individual = $request->price_hospitalization_night_individual ? floatval($request->price_hospitalization_night_individual) : null;
            $procedure->recommended_minimum_clinical_samples = intval($request->recommended_minimum_clinical_samples ?? 0);
            $procedure->is_active = 1;
            $procedure->procedure_category_id = json_decode($request->procedure_category_id)->value;
            $procedure->is_default_biopsy = 0;
            $procedure->is_visible = $request->is_visible;

            if (is_array($surgeries) && count($surgeries) > 0) {
                $procedure->surgeries()->sync(array_column($surgeries, 'value'));
            } else {
                $surgery = Surgery::where('code', $request->code)->first();
                if ($surgery) {
                    $procedure->surgeries()->sync([$surgery->id]);
                } else {
                    $procedure->surgeries()->sync([]);
                }
            }

            if ($procedure->save()) {
                return ApiResponse::Ok(['procedure' => $procedure]);
            }
            
            return ApiResponse::BadRequest(['request' => $request->all()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id)
    {
        try {
            $procedure = Procedure::find($id);
            if (!$procedure) {
                return ApiResponse::NotFound();
            }
            if ($procedure->delete()) {
                return ApiResponse::Ok(['procedure' => $procedure]);
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
