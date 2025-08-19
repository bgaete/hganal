<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Exception;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;

class SettingController
{

    public function index(): JsonResponse
    {
        try {
            $eloquentSettings = Setting::where('is_editable',1)->get();
            return ApiResponse::Ok(['settings' => $eloquentSettings]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $eloquentSetting = Setting::find($id);
            return ApiResponse::Ok(['setting' => $eloquentSetting]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            $holidaysCalendarEloquent = new Setting();
            $holidaysCalendarEloquent->key = $request->key;
            $holidaysCalendarEloquent->value = $request->value;
            $holidaysCalendarEloquent->description = $request->description;
            $holidaysCalendarEloquent->save();
            return ApiResponse::Created(['setting' => $holidaysCalendarEloquent]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        try {
            $eloquentSetting = Setting::find($id);
            $eloquentSetting->key = $request->key;
            $eloquentSetting->value = $request->value;
            $eloquentSetting->description = $request->description;
            $eloquentSetting->save();

            return ApiResponse::Created(['setting' => $eloquentSetting]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }


}
