<?php


namespace App\Http\Controllers\Api\V1\PavilionBudget;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\Patient;
use App\Models\PavilionBudget;
use App\Models\Room;
use App\Models\Surgeon;
use App\Packages\Hydra\Actions\PavilionBudget\HydraNewPavilionBudgetAdmin;
use App\Packages\Hydra\Actions\PavilionBudget\HydraNewPavilionBudgetDoctor;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Core\Shared\Logic\Validations;
use Core\Surgeon\Infrastructure\Controllers\DeletePavilionBudgetController;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Willywes\ApiResponse\ApiResponse;

class PavilionBudgetController extends Controller
{
    private $pavilionBudgetController;

    public function __construct(\Core\PavilionBudget\Infrastructure\Controllers\PavilionBudgetController $pavilionBudgetController)
    {
        $this->pavilionBudgetController = $pavilionBudgetController;
    }

    /**
     * @return JsonResponse
     */
    public function resources(): JsonResponse
    {

        return $this->pavilionBudgetController->resources();

    }

    public function pavilionSchedulesWeekly(Request $request): JsonResponse
    {

        return $this->pavilionBudgetController->pavilionSchedulesWeekly($request->surgeon_id, $request->date);
    }

    public function findPatientByIdNumber(Request $request): JsonResponse
    {
        try {
            $response = $this->pavilionBudgetController->findPatientByIdNumber($request->id_number);
            if (!$response) {
                return ApiResponse::JsonError();
            }
            return ApiResponse::Ok(['patient' => $response]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function findSurgeonByIdNumber(Request $request): JsonResponse
    {
        try {
            $response = Surgeon::where('id_number', $request->id_number)->get()->first();
            if (!$response) {
                return ApiResponse::JsonError();
            }
            return ApiResponse::Ok(['surgeon' => $response]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function surgeonTeamBySurgeonId(Request $request): JsonResponse
    {

        $response = $this->pavilionBudgetController->surgeonTeamBySurgeonId($request->surgeon_id);
        return $response;
    }

    public function store(Request $request): JsonResponse
    {
        //try {

        $rules = [
            'patient.id_number' => 'required',
//            'patient.address' => 'required',
//            'patient.birthdate' => 'required',
            'patient.email' => 'required',
            'patient.first_name' => 'required',
            // 'patient.last_name' => 'required',
            // 'patient.phone' => 'required',
            // 'patient.second_last_name' => 'required',
        ];

        if ($request->surgeon_id) {
            $rules += [
                'surgeon.id_number' => 'required',
                'surgeon.address' => 'required',
                'surgeon.birthdate' => 'required',
                'surgeon.email' => 'required',
                'surgeon.first_name' => 'required',
                'surgeon.last_name' => 'required',
                'surgeon.phone' => 'required',
            ];
        }

        $messages = [
            'patient.id_number.required' => 'Debe ingresar el rut del paciente.',
//            'patient.address.required' => 'Debe ingresar la dirección del paciente.',
//            'patient.birthdate.required' => 'Debe ingresar la fecha de nacimiento del paciente.',
            'patient.email.required' => 'Debe ingresar el email del paciente.',
            'patient.first_name.required' => 'Debe ingresar el nombre del paciente.',
            'patient.last_name.required' => 'Debe ingresar el apellido del paciente.',
            'patient.phone.required' => 'Debe ingresar el numero de celular del paciente.',
            'patient.second_last_name.required' => 'Debe ingresar el segundo apellido del paciente.',
            'surgeon.id_number.required' => 'Debe ingresar el rut del cirujano.',
            'surgeon.address.required' => 'Debe ingresar la dirección del cirujano.',
            'surgeon.birthdate.required' => 'Debe ingresar la fecha de nacimiento del cirujano.',
            'surgeon.email.required' => 'Debe ingresar el email del cirujano.',
            'surgeon.first_name.required' => 'Debe ingresar el nombre del cirujano.',
            'surgeon.last_name.required' => 'Debe ingresar el segundo nombre del cirujano.',
            'surgeon.phone.required' => 'Debe ingresar el numero de celular del cirujano.',
            'surgeon.second_last_name.required' => 'Debe ingresar el segundo nombre del cirujano.',
        ];



        $validator = Validator::make($request->all(), $rules, $messages);
        Log::info($validator->passes());
        if ($validator->passes()) {

            $patient = Patient::where('id_number', $request->patient['id_number'])->first();
            if ($patient) {
                $patient->update($request->patient);
            } else {
                $patient = new Patient($request->patient);
                $patient->save();
            }
            $surgeon = $request->surgeon_id ? Surgeon::where('id', $request->surgeon_id)->first() : Surgeon::where('id_number', $request->surgeon['id_number'])->first();

            $requestSurgeon=collect([
                'id_number'=> $request->surgeon['id_number'],
                'id_number_type'=> $request->surgeon['id_number_type'],
                'first_name'=> $request->surgeon['first_name'],
                'last_name'=> $request->surgeon['last_name'],
                'second_last_name'=> $request->surgeon['second_last_name'],
                'address' =>$request->surgeon['address'],
                'phone_code'=> $request->surgeon['phone_code'],
                'phone'=> $request->surgeon['phone'],
                'birthdate'=> Carbon::parse($request->surgeon['birthdate']),
                'email'=> $request->surgeon['email'],
                'password'=>bcrypt(rand(1000,9999))]);

            if ($surgeon) {
                $surgeon->update($requestSurgeon->except(['password'])->toArray());
            } else {
                $surgeon = new Surgeon($requestSurgeon->toArray());
                $surgeon->save();
            }

            $pavilionBudget = new PavilionBudget();
            $pavilionBudget->budget_date = now();
            $pavilionBudget->clinical_samples_quantity = $request->clinical_samples_quantity;
            $pavilionBudget->patient_id = $patient->id;
            $pavilionBudget->time_surgeon = $request->time_surgeon;
            $pavilionBudget->surgeon_id = $surgeon->id;
            $pavilionBudget->room_type = $request->room_type;
            $pavilionBudget->hospitalized_days = $request->hospitalized_days;
            $pavilionBudget->is_hospitalized = $request->is_hospitalized;
//            $pavilionBudget->end_date_hospitalized = $request->is_hospitalized ? Carbon::parse($request->end_date)->addDays(intVal($request->hospitalized_days) - 1)  : null;
            $pavilionBudget->require_anesthetist_staff = $request->require_anesthetist_staff;
            $pavilionBudget->patient = json_encode($request->patient);
            $pavilionBudget->price = json_encode($request->price);
            $pavilionBudget->procedures = json_encode($request->procedures);
            $pavilionBudget->supplies = json_encode($request->supplies);
            $pavilionBudget->surgeon = json_encode($request->surgeon);

            if ($pavilionBudget->save()) {
                $this->sendEmailAdminSurgeon($pavilionBudget->id);

                return ApiResponse::JsonSuccess([
                    'pavilion_budget' => $pavilionBudget
                ], 'Su solicitud ha sido procesada correctamente.', 'Solicitud aceptada.');
            }
            return ApiResponse::BadRequest([
                'request' => $request->all()
            ], 'No se ha podido guardar el paciente.');
        }

        return ApiResponse::JsonFieldValidation($validator->errors(), null, 'Error en la información ingresada');

        //} catch (Exception $exception) {
        //    return ApiResponse::InternalServerError($exception->getMessage());
        //}
    }


    public function storeWithOtherUserType(Request $request): JsonResponse
    {
        //try {

        $rules = [
            'patient.id_number' => 'required',
//            'patient.address' => 'required',
//            'patient.birthdate' => 'required',
            'patient.email' => 'required',
            'patient.first_name' => 'required',
            'patient.phone' => 'required',
        ];

        if ($request->surgeon_id) {
            $rules += [
                'surgeon.id_number' => 'required',
                'surgeon.address' => 'required',
                'surgeon.birthdate' => 'required',
                'surgeon.email' => 'required',
                'surgeon.first_name' => 'required',
                'surgeon.last_name' => 'required',
                'surgeon.phone' => 'required',
            ];
        }

        $messages = [
            'patient.id_number.required' => 'Debe ingresar el rut del paciente.',
//            'patient.address.required' => 'Debe ingresar la dirección del paciente.',
//            'patient.birthdate.required' => 'Debe ingresar la fecha de nacimiento del paciente.',
            'patient.email.required' => 'Debe ingresar el email del paciente.',
            'patient.first_name.required' => 'Debe ingresar el nombre del paciente.',
            'patient.last_name.required' => 'Debe ingresar el segundo nombre del paciente.',
            'patient.phone.required' => 'Debe ingresar el numero de celular del paciente.',
            'patient.second_last_name.required' => 'Debe ingresar el segundo nombre del paciente.',
            'surgeon.id_number.required' => 'Debe ingresar el rut del cirujano.',
            'surgeon.address.required' => 'Debe ingresar la dirección del cirujano.',
            'surgeon.birthdate.required' => 'Debe ingresar la fecha de nacimiento del cirujano.',
            'surgeon.email.required' => 'Debe ingresar el email del cirujano.',
            'surgeon.first_name.required' => 'Debe ingresar el nombre del cirujano.',
            'surgeon.last_name.required' => 'Debe ingresar el segundo nombre del cirujano.',
            'surgeon.phone.required' => 'Debe ingresar el numero de celular del cirujano.',
            'surgeon.second_last_name.required' => 'Debe ingresar el segundo nombre del cirujano.',
        ];



        $validator = Validator::make($request->all(), $rules, $messages);
        Log::info($validator->passes());
        if ($validator->passes()) {

            $patient = Patient::where('id_number', $request->patient['id_number'])->first();
            if ($patient) {
                $patient->update($request->patient);
            } else {
                $patient = new Patient($request->patient);
                $patient->save();
            }
            $surgeon = $request->surgeon_id ? Surgeon::where('id', $request->surgeon_id)->first() : Surgeon::where('id_number', $request->surgeon['id_number'])->first();


            $pavilionBudget = new PavilionBudget();
            $pavilionBudget->budget_date = now();
            $pavilionBudget->clinical_samples_quantity = $request->clinical_samples_quantity;
            $pavilionBudget->time_surgeon = $request->time_surgeon;
            $pavilionBudget->patient_id = $patient->id;
            $pavilionBudget->surgeon_id = $surgeon->id;
            $pavilionBudget->room_type = $request->room_type;
            $pavilionBudget->hospitalized_days = $request->hospitalized_days;
            $pavilionBudget->is_hospitalized = $request->is_hospitalized;
//            $pavilionBudget->end_date_hospitalized = $request->is_hospitalized ? Carbon::parse($request->end_date)->addDays(intVal($request->hospitalized_days) - 1)  : null;
            $pavilionBudget->require_anesthetist_staff = $request->require_anesthetist_staff ?? 0;
            $pavilionBudget->patient = json_encode($request->patient);
            $pavilionBudget->price = json_encode($request->price);
            $pavilionBudget->procedures = json_encode($request->procedures);
            $pavilionBudget->surgeon = json_encode($surgeon);

            if ($pavilionBudget->save()) {

                return ApiResponse::JsonSuccess([
                    'pavilion_budget' => $pavilionBudget
                ], 'Su solicitud ha sido procesada correctamente.', 'Solicitud aceptada.');
            }
            return ApiResponse::BadRequest([
                'request' => $request->all()
            ], 'No se ha podido guardar el paciente.');
        }

        return ApiResponse::JsonFieldValidation($validator->errors(), null, 'Error en la información ingresada');

        //} catch (Exception $exception) {
        //    return ApiResponse::InternalServerError($exception->getMessage());
        //}
    }

    public function destroy($id): JsonResponse
    {
        try {
            $controller = new DeletePavilionBudgetController($this->repository);
            return ApiResponse::Ok(['Pavilion_budget' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function sendEmail(Request $request)
    {
        try {
            $this->sendEmailDoctorSurgeon($request->pavilion_budget_id);
            return ApiResponse::Ok(null, 'Hemos enviado el presupuesto al email del cirujano.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    private function sendEmailDoctorSurgeon($pavilion_budget_id)
    {
        try {
            $budget = PavilionBudget::with(['patient', 'surgeon.assistants'])->where('id', $pavilion_budget_id)->first();
            $budget->procedures = json_decode($budget->procedures);
            $budget->price = json_decode($budget->price);

            $hydraNewPavilionBudgetDoctor = new HydraNewPavilionBudgetDoctor($budget->toArray());
            $hydraNewPavilionBudgetDoctor->execute();

            $hydraNewPavilionBudgetAdmin = new HydraNewPavilionBudgetAdmin($budget->toArray());
            $hydraNewPavilionBudgetAdmin->execute();
        } catch (Exception $exception) {
            Log::error($exception);
        }
    }

    private function sendEmailAdminSurgeon($pavilion_budget_id)
    {
        try {
            $budget = PavilionBudget::with(['patient', 'surgeon.assistants'])->where('id', $pavilion_budget_id)->first();
            $budget->procedures = json_decode($budget->procedures);
            $budget->price = json_decode($budget->price);

            $hydraNewPavilionBudgetAdmin = new HydraNewPavilionBudgetAdmin($budget->toArray());
            $hydraNewPavilionBudgetAdmin->execute();
            $hydraNewPavilionBudgetDoctor = new HydraNewPavilionBudgetDoctor($budget->toArray());
            $hydraNewPavilionBudgetDoctor->execute();
        } catch (Exception $exception) {
            Log::error($exception);
        }

    }

    public function download(Request $request)
    {
        try {

            $budget = PavilionBudget::with(['patient', 'surgeon'])->where('id', $request->pavilion_budget_id)->first();

            $budget->procedures = json_decode($budget['procedures']);
            $budget->price = json_decode($budget['price']);

            $data = [
                'type' => 'pdf',
                'budget' => $budget->toArray(),
                'room' => $budget->room_type ? Room::where('type',$budget->room_type)->get()->first() : null,
                'template' => $request->template
            ];

            $pdf = PDF::loadView('pdfs.budget', $data);

            return $pdf->setPaper('a4', 'portrait')->setWarnings(false)->stream('presupuesto-' . $budget->id . '.pdf');

        } catch (Exception $exception) {
            return ['error' => $exception->getMessage()];
            // return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function validateEmail($email): JsonResponse
    {
        try {

            $validation =new Validations();
            $validationEmail = $validation->validationEmail($email);
            return ApiResponse::Ok($validationEmail);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
