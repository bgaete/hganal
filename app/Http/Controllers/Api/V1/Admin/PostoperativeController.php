<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\Request;
use App\Models\Postoperative;
use Illuminate\Support\Facades\Validator;
use App\Models\PostoperativeAdverseEvent;

class PostoperativeController extends Controller
{
    public function index($date)
    {
        $patient_rosters = Postoperative::with([
            'pavilion_reservation.pavilion',
            'pavilion_reservation.patient',
            'pavilion_reservation.surgeon',
            'adverse_events'
        ])
            ->whereDate('recovery_entry_date', $date)
            ->get();

        return ApiResponse::Ok([
            'patient_rosters' => $patient_rosters,
        ]);
    }

    public function discharge(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'postoperative_id' => 'required',
            ]);

            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidationError($validator->errors(), 'Error de validación');
            }

            $postoperative = Postoperative::find($request->postoperative_id);
            if ($postoperative) {
                $postoperative->is_discharged = true;
                $postoperative->discharged_at = now();

                if ($postoperative->save()) {
                    return ApiResponse::Ok(['postoperative' => $postoperative], 'Paciente dado de alta correctamente');
                }
                return ApiResponse::InternalServerError('Error al guardar');
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }


    public function getAdverseEvents($id)
    {
        try {
            $postoperative = Postoperative::with([
                'pavilion_reservation.pavilion',
                'pavilion_reservation.patient',
                'pavilion_reservation.surgeon',
            ])->find($id);

            if ($postoperative) {
                $adverse_events = PostoperativeAdverseEvent::where('postoperative_id', $id)->get();
                return ApiResponse::Ok([
                    'adverse_events' => $adverse_events,
                    'postoperative' => $postoperative
                ]);
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function storeAdverseEvent(Request $request)
    {
        try {
            $rules = [
                'date' => 'required',
                'service' => 'required',
                'option' => 'required',
                'shift' => 'required',
                'category' => 'required',
                'facts_ocurred' => 'required',
                'taken_actions' => 'required',
                'improvements_suggestion' => 'required',
                'professional_name' => 'required',
                'professional_position' => 'required',
                'professional_service' => 'required',
                'professional_email' => 'required|email',
                'is_reported' => 'required',
                'responsible_reported' => 'required',
                'postoperative_id' => 'required',
            ];

            $messages = [
                'date.required' => 'La fecha es requerida',
                'service.required' => 'El servicio es requerido',
                'option.required' => 'La opción es requerida',
                'shift.required' => 'El turno es requerido',
                'category.required' => 'La categoría es requerida',
                'facts_ocurred.required' => 'Los hechos ocurridos son requeridos',
                'taken_actions.required' => 'Las acciones tomadas son requeridas',
                'improvements_suggestion.required' => 'Las sugerencias de mejora son requeridas',
                'professional_name.required' => 'El nombre del profesional es requerido',
                'professional_position.required' => 'El cargo del profesional es requerido',
                'professional_service.required' => 'El servicio del profesional es requerido',
                'professional_email.required' => 'El correo electrónico del profesional es requerido',
                'professional_email.email' => 'El correo electrónico del profesional no es válido',
                'is_reported.required' => 'El campo informado es requerido',
                'responsible_reported.required' => 'El responsable informado es requerido',
                'postoperative_id.required' => 'El post operatorio es requerido',

            ];

            $validator = Validator::make($request->all(), $rules, $messages);


            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidationError($validator->errors());
            }

            $postoperative_event = PostoperativeAdverseEvent::create($request->all());

            return ApiResponse::Created(['postoperative_adverse_event' => $postoperative_event], 'Evento adverso creado correctamente');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function updateAdverseEvent(Request $request, $id)
    {
        try {
            $rules = [
                'date' => 'required',
                'service' => 'required',
                'option' => 'required',
                'shift' => 'required',
                'category' => 'required',
                'facts_ocurred' => 'required',
                'taken_actions' => 'required',
                'improvements_suggestion' => 'required',
                'professional_name' => 'required',
                'professional_position' => 'required',
                'professional_service' => 'required',
                'professional_email' => 'required|email',
                'is_reported' => 'required',
                'responsible_reported' => 'required',
                'postoperative_id' => 'required',
            ];

            $messages = [
                'date.required' => 'La fecha es requerida',
                'service.required' => 'El servicio es requerido',
                'option.required' => 'La opción es requerida',
                'shift.required' => 'El turno es requerido',
                'category.required' => 'La categoría es requerida',
                'facts_ocurred.required' => 'Los hechos ocurridos son requeridos',
                'taken_actions.required' => 'Las acciones tomadas son requeridas',
                'improvements_suggestion.required' => 'Las sugerencias de mejora son requeridas',
                'professional_name.required' => 'El nombre del profesional es requerido',
                'professional_position.required' => 'El cargo del profesional es requerido',
                'professional_service.required' => 'El servicio del profesional es requerido',
                'professional_email.required' => 'El correo electrónico del profesional es requerido',
                'professional_email.email' => 'El correo electrónico del profesional no es válido',
                'is_reported.required' => 'El campo informado es requerido',
                'responsible_reported.required' => 'El responsable informado es requerido',
                'postoperative_id.required' => 'El post operatorio es requerido',

            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->fails()) {
                return ApiResponse::JsonFieldValidationError($validator->errors());
            }

            $postoperative_event = PostoperativeAdverseEvent::find($id);
            if ($postoperative_event) {
                $postoperative_event->update($request->all());
                return ApiResponse::Ok(['postoperative_adverse_event' => $postoperative_event], 'Evento adverso actualizado correctamente');
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
