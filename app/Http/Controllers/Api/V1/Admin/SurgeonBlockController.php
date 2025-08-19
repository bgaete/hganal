<?php


namespace App\Http\Controllers\Api\V1\Admin;


use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Http\TempLogic\SchedulesApp;
use App\Models\Surgeon;
use Exception;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;

class SurgeonBlockController extends Controller
{
    public function index(Request $request)
    {
        try {

            $surgeon_blocks = Surgeon::where('surgeon_id', '=', $request->surgeon_id)->get();
            $locked_blocks = Surgeon::where('surgeon_id', '<>', $request->surgeon_id)->get();
            return ApiResponse::Ok(SchedulesApp::getByDate());

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
