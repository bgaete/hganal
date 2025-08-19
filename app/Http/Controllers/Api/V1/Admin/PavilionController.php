<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Models\Pavilion;
use Core\Pavilion\Infrastructure\Repositories\EloquentPavilionRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;

class PavilionController
{
    private $repository;

    public function __construct(EloquentPavilionRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Obtener todos los pabellones con sus clínicas asociadas.
     */
    public function index(): JsonResponse
    {
        try {
            $pavilions = Pavilion::with('clinic')->get();
            return ApiResponse::Ok(['pavilions' => $pavilions], 'Lista de pabellones obtenida con éxito');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * Crear un nuevo pabellón.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            // Validar los datos recibidos
            $validated = $request->validate([
                'code'        => 'required|string|max:50|unique:pavilions,code',
                'name'        => 'required|string|max:255',
                'description' => 'nullable|string|max:1000',
                'clinic_id'   => 'required|exists:clinics,id'
            ]);

            $isSaved = $this->repository->savePavilion(
                $validated['code'],
                $validated['name'],
                $validated['description'] ?? null,
                $validated['clinic_id']
            );

            if ($isSaved) {
                return ApiResponse::Ok(null, 'Pabellón creado con éxito');
            }

            return ApiResponse::BadRequest('Error al guardar el pabellón. Verifique los datos e intente nuevamente.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * Actualizar un pabellón existente.
     */
    public function update(Request $request, $id): JsonResponse
    {
        try {
            // Validar los datos recibidos
            $validated = $request->validate([
                'code'        => "required|string|max:50|unique:pavilions,code,$id",
                'name'        => 'required|string|max:255',
                'description' => 'nullable|string|max:1000',
                'clinic_id'   => 'required|exists:clinics,id'
            ]);

            $isUpdated = $this->repository->updatePavilion(
                $id,
                $validated['code'],
                $validated['name'],
                $validated['description'] ?? null,
                $validated['clinic_id']
            );

            if ($isUpdated) {
                return ApiResponse::Ok(null, 'Pabellón actualizado con éxito');
            }

            return ApiResponse::BadRequest('No se pudo actualizar el pabellón. Verifique los datos e intente nuevamente.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * Obtener detalles de un pabellón.
     */
    public function show($id): JsonResponse
    {
        try {
            $pavilion = Pavilion::with('clinic')->find($id);

            if ($pavilion) {
                return ApiResponse::Ok(['pavilion' => $pavilion], 'Pabellón encontrado con éxito');
            }

            return ApiResponse::BadRequest('Pabellón no encontrado.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    /**
     * Eliminar un pabellón.
     */
    public function delete($id): JsonResponse
    {
        try {
            $isDeleted = $this->repository->deletePavilion($id);

            if ($isDeleted) {
                return ApiResponse::Ok(null, 'Pabellón eliminado con éxito');
            }

            return ApiResponse::BadRequest('No se pudo eliminar el pabellón.');
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}

