<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Http\Requests\Clinic\RequestStoreClinic;
use App\Http\Requests\Clinic\RequestUpdateClinic;
use Core\Clinic\Infrastructure\Controllers\GetClinicController;
use Core\Clinic\Infrastructure\Repositories\EloquentClinicRepository;
use Exception;
use Illuminate\Validation\ValidationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;
use App\Models\Clinic;

class ClinicController
{
    private $repository;

    public function __construct(EloquentClinicRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * List all clinics.
     */
    public function index(): JsonResponse
    {
        try {
            $controller = new GetClinicController($this->repository);
            $clinics = $controller->__invoke();
            return ApiResponse::Ok(['clinics' => $clinics]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * Store a new clinic.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $isSaved = $this->repository->saveClinic(
                $request->input('name'),
                $request->input('address'),
                $request->input('color'),
                $request->input('abreviation'),
                $request->input('phone'),
                $request->input('email')
            );

            if ($isSaved) {
                return ApiResponse::Ok($isSaved, 'Clínica creada con éxito.');
            }
    
            return ApiResponse::BadRequest('Error al guardar la clínica. Verifique los datos e intente nuevamente.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(
                ApiHelper::handleShowError($exception, 'Error inesperado al crear la clínica.')
            );
        }
    }
    

    /**
     * Update an existing clinic.
     */
    public function update(Request $request, $id): JsonResponse
    {
        try {
            // Validación de los datos entrantes
            $validatedData = $request->validate([
                'abreviation' => 'required|string|max:10',
                'name' => 'required|string|max:255',
                'color' => 'required|string|regex:/^#[0-9A-Fa-f]{6}$/', // Validar formato hexadecimal del color
                'phone' => 'required|string|max:15',
                'email' => 'required|email|max:255',
                'address' => 'required|string|max:255',
            ]);
    
            // Intentar la actualización
            $isUpdated = $this->repository->updateClinic(
                $id,
                $validatedData['name'],
                $validatedData['address'],
                $validatedData['color'],
                $validatedData['abreviation'],
                $validatedData['phone'],
                $validatedData['email'],
            );
    
            // Respuesta según el resultado
            if ($isUpdated) {
                return ApiResponse::Ok($isUpdated, 'Clínica actualizada con éxito');
            }
    
            return ApiResponse::BadRequest('No se pudo actualizar la clínica.'); // Mensaje más claro para errores del lado del cliente
        } catch (ValidationException $validationException) {
            // Manejar errores de validación
            return ApiResponse::BadRequest($validationException->errors());
        } catch (Exception $exception) {
            // Manejar errores inesperados
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
    

    /**
     * Show a specific clinic by ID.
     */
    public function show($id): JsonResponse
    { 
        try {
            $clinic = Clinic::where('id',$id)->first();

            if ($clinic) {
                return ApiResponse::Ok(['clinic.pavilion' => $clinic], 'Clínica encontrada con éxito');
            }

            return ApiResponse::BadRequest('Clínica no encontrada.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    

    /**
     * Delete a specific clinic by ID.
     */
    public function delete($id): JsonResponse
    {
        try {
            $isDeleted = $this->repository->deleteClinic($id);

            if ($isDeleted) {
                return ApiResponse::Ok(null, 'Clínica eliminada con éxito');
            }

            return ApiResponse::NotFound('No se pudo eliminar la clínica.'); // Cambiado a NotFound en lugar de BadRequest
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * Get all pavilions from a specific clinic.
     */
    public function getPavilionsByClinics($clinic_id): JsonResponse
    {
        try {
            $pavilions = Clinic::find($clinic_id)->pavilions;

            if ($pavilions) {
                return ApiResponse::Ok(['pavilions' => $pavilions], 'Pabellones encontrados con éxito');
            }

            return ApiResponse::BadRequest('No se encontraron pabellones para la clínica.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
