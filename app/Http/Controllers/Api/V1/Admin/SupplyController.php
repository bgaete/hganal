<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\Supply;
use App\Models\Surgery;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Willywes\ApiResponse\ApiResponse;

class SupplyController extends Controller
{
    public function index()
    {
        try {
            $supplies = Supply::get();
            return ApiResponse::Ok(['supplies' => $supplies]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function create(Request $request)
    {
        try {
            return ApiResponse::Ok(
                [
                ]
            );
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public  function active(Request $request){
        try {
            $supply = Supply::find($request->id);

            if (!$supply) {
                return ApiResponse::JsonError(null, 'Insumo no encontrado.');
            }

            $supply->is_active = $request->active;

            if ($supply->save()) {
                return ApiResponse::JsonSuccess(['supply' => $supply], 'Insumo ' . ($request->active ? ' activado ' : ' desactivado ') . ' correctamente.');
            }
            return ApiResponse::JsonError(null, 'No se ha podido activar/desactivar el insumo.');

        } catch (\Exception $exception) {
            return ApiResponse::JsonError(null, 'Exception ' . $exception->getMessage());
        }
    }
    public function store(Request $request)
    {

        try {

            $rules = [
                'code' => 'required',
                'stock' => 'required',
                'price' => 'required',
            ];

            $messages = [
                'code.required' => 'Debe ingresar un código',
                'stock.required' => 'Debe ingresar un stock',
                'price.required' => 'Debe ingresar un precio',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidationError($validator->errors());
            }
            $supply = new Supply();
            $supply->code = $request->code;
            $supply->description = $request->description;
            $supply->stock = $request->stock;
            $supply->price = $request->price;
//            $supply->is_active = $request->is_active;
            $supply->save();

            if ($supply->save()) {
                return ApiResponse::Ok(['supply' => $supply]);
            }
            return ApiResponse::BadRequest(['request' => $request->all()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
    public function edit($id)
    {
        try {
            $supply = Supply::find($id);

            if (!$supply) {
                return ApiResponse::NotFound();
            }

            return ApiResponse::Ok([
                'supply' => $supply,
            ]);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id)
    {
        try {
            $supply = Supply::find($id);

            if (!$supply) {
                return ApiResponse::NotFound();
            }


            return ApiResponse::Ok([
                'supply' => $supply,
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id)
    {

        try {

            $rules = [
                'code' => 'required',
                'stock' => 'required',
                'price' => 'required',
            ];

            $messages = [
                'code.required' => 'Debe ingresar un código',
                'stock.required' => 'Debe ingresar un stock',
                'price.required' => 'Debe ingresar un precio',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if (!$validator->passes()) {
                return ApiResponse::JsonFieldValidationError($validator->errors());
            }

            $supply = Supply::find($id);

            if (!$supply) {
                return ApiResponse::NotFound();
            }

            $supply->code = $request->code;
            $supply->description = $request->description;
            $supply->stock = $request->stock;
            $supply->price = $request->price;
//            $supply->is_active = $request->is_active;


            if ($supply->save()) {
                return ApiResponse::Ok(['supply' => $supply]);
            }
            return ApiResponse::BadRequest(['request' => $request->all()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id)
    {
        try {
            $supply = Supply::find($id);
            if (!$supply) {
                return ApiResponse::NotFound();
            }
            if ($supply->delete()) {
                return ApiResponse::Ok(['supply' => $supply]);
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
