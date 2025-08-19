<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Api\Web\V2\Core\Customer\OrderRepository;
use App\Http\Controllers\Controller;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;
use App\Models\Patient;
use App\Http\Requests\Patient\RequestStorePatient;
use App\Http\Requests\Patient\RequestUpdatePatient;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\Patients;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    public function __construct()
    {
        //        $this->middleware(['auth:admin-api']);
    }

    public function index(Request $request): JsonResponse
    {
        try {

            $perPage = $request->input('per_page', 10);
            $page = $request->input('page', 1);
            $search = $request->input('search');

            $query = Patient::query();

            if (!empty($search)) {
                $query->where(function ($q) use ($search) {
                    $q->whereRaw(
                        "CONCAT(first_name, ' ', last_name, ' ', second_last_name) LIKE ?",
                        ["%{$search}%"]
                    )
                    ->orWhere('id_number', 'like', "%{$search}%")
                    ->orWhere('id_number_type', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
                });
            }

            $patients = $query->paginate($perPage, ['*'], 'page', $page);
            return ApiResponse::Ok([
                'patients' => $patients->items(),
                'total' => $patients->total(),
            ]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $patient = Patient::with(['pavilion_reservations.pavilion.clinic', 'pavilion_reservations.surgeon', 'pavilion_reservations.patient'])->find($id);
            if ($patient) {
                return ApiResponse::Ok(['patient' => $patient]);
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(RequestStorePatient $request): JsonResponse
    {
        try {
            $nameParts = explode(' ', trim($request->first_name));

            $firstName = $nameParts[0] ?? '';
            $lastName = $nameParts[1] ?? 'No Aplica';
            $secondLastName = isset($nameParts[2]) ? implode(' ', array_slice($nameParts, 2)) : '';
    
            $data = $request->except(['is_active', 'age']);
            $data['first_name'] = $firstName;
            $data['last_name'] = $lastName;
            $data['second_last_name'] = $secondLastName;
    
            $patient = Patient::create($data);

            if ($patient) {
                return ApiResponse::Ok(null, 'El paciente se ha guardado exitosamente.');
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(RequestUpdatePatient $request): JsonResponse
    {
        try {

            $patient = Patient::find($request->id);
            $nameParts = explode(' ', trim($request->first_name));

            $firstName = $nameParts[0] ?? '';
            $lastName = $nameParts[1] ?? $request->last_name;

            if(isset($nameParts[2])) {
                // Si hay más partes después del segundo elemento
                $remainingParts = implode(' ', array_slice($nameParts, 2));
                $secondLastName = $remainingParts;
            } else {
                $secondLastName = '';
            }
    
            $data = $request->except(['is_active', 'age']);
            $data['first_name'] = $firstName;
            $data['last_name'] = $lastName;
            $data['second_last_name'] = $secondLastName;

            if ($patient->update($data)) {
                return ApiResponse::Ok(null, 'El paciente se ha actualizado exitosamente.');
            }
            return ApiResponse::BadRequest();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id)
    {
        try {
            $patient = Patient::find($id);
            if ($patient->delete()) {
                return ApiResponse::Ok(null, 'El paciente se ha eliminado exitosamente.');
            }
            return ApiResponse::NotFound();
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function export(Request $request)
    {
        try {

            $search = $request->input('search');

            $query = Patient::query();

            if (!empty($search)) {
                $query->where(function ($q) use ($search) {
                    $q->whereRaw(
                        "CONCAT(first_name, ' ', last_name, ' ', second_last_name) LIKE ?",
                        ["%{$search}%"]
                    )
                    ->orWhere('id_number', 'like', "%{$search}%")
                    ->orWhere('id_number_type', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
                });
            }

            $patients = $query->get()->toArray();
            $date = now()->format('Y-m-d');
            return Excel::download(new Patients($patients), 'Pacientes-del-' . $date . '.xlsx');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
