<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Models\Assistant;
use App\Packages\Hydra\Actions\Auth\HydraPasswordRegister;
use Core\Assistant\Infrastructure\Controllers\CreateAssistantController;
use Core\Assistant\Infrastructure\Controllers\DeleteAssistantController;
use Core\Assistant\Infrastructure\Controllers\GetAssistantController;
use Core\Assistant\Infrastructure\Controllers\GetSurgeonAssistantController;
use Core\Assistant\Infrastructure\Controllers\SaveSurgeonController;
use Core\Assistant\Infrastructure\Controllers\UpdateAssistantController;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;
use Core\Assistant\Infrastructure\Controllers\GetAllAssistantController;
use Core\SurgeonAssistant\Infrastructure\Controllers\GetSurgeonWithoutAssistantController;
use Spatie\Permission\Models\Permission;
use Willywes\ApiResponse\ApiResponse;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AssistantController
{
    private $repository;

    /**
     * AssistantController constructor.
     * @param EloquentAssistantRepository $repository
     */
    public function __construct(EloquentAssistantRepository $repository)
    {
        $this->repository = $repository;
    }

    public function index(): JsonResponse
    {
        try {
            $controller = new GetAllAssistantController($this->repository);
            return ApiResponse::Ok(['assistants' => $controller->__invoke()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $assistant = Assistant::with('permissions')->find($id);
            return ApiResponse::Ok(['assistant' =>  $assistant]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            $assistant = new Assistant;
            $assistant->id_number = $request->input('id_number');
            $assistant->id_number_type = $request->input('id_number_type');

            // Procesamiento del full name
            $fullName = trim($request->input('first_name', ''));
            $nameParts = preg_split('/\s+/', $fullName);

            $assistant->first_name = $nameParts[0] ?? '';

            // Si viene el last_name en el request, lo usamos. Si no, tratamos de obtenerlo de $nameParts
            if ($request->filled('last_name')) {
                $assistant->last_name = $request->input('last_name');
            } else {
                $assistant->last_name = $nameParts[1] ?? ' ';
            }

            // Si viene el second_last_name en el request, lo usamos. Si no, tratamos de obtenerlo del resto de $nameParts
            if ($request->filled('second_last_name')) {
                $assistant->second_last_name = $request->input('second_last_name');
            } else {
                if (count($nameParts) > 2) {
                    $assistant->second_last_name = implode(' ', array_slice($nameParts, 2));
                } else {
                    $assistant->second_last_name = ' ';
                }
            }

            $assistant->email = $request->input('email');
            $assistant->phone_code = $request->input('phone_code');
            $assistant->phone = $request->input('phone');
            $assistant->password = bcrypt($request->input('password'));

            $permissions = json_decode($request->input('select_permissions'), true);
            $assistant->save();

            foreach ($permissions as $key => $item) {
                $assistant->givePermissionTo(Permission::find($item['value'])->name);
            }

            return ApiResponse::Created(['assistant' => $assistant]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        try {
            $assistant = Assistant::find($id);
            $assistant->id_number = $request->input('id_number');
            $assistant->id_number_type = $request->input('id_number_type');
            $assistant->first_name = $request->input('first_name');
            $assistant->last_name = $request->input('last_name');
            $assistant->second_last_name = $request->input('second_last_name');
            $assistant->email = $request->input('email');
            $assistant->phone_code = $request->input('phone_code');
            $assistant->phone = $request->input('phone');

            $permissions = json_decode($request->input('select_permissions'), true);
            $permissions_prev = collect(json_decode($request->input('permissions'), true))->map(function ($permission) {
                return [
                    'label' => $permission['public_name'],
                    'value' => $permission['id']
                ];
            });
            $assistant->save();

            if(json_encode($permissions) !== json_encode($permissions_prev)){
                $assistant->syncPermissions();
                foreach ($assistant->tokens as $token) {
                    $token->revoke();
                }
                foreach ($permissions as $key => $item) {
                    $assistant->givePermissionTo(Permission::find($item['value'] )->name);
                }
            }



            return ApiResponse::Created(['assistant' => $assistant]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id): JsonResponse
    {
        try {
            $controller = new DeleteAssistantController($this->repository);
            return ApiResponse::Ok(['assistant' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function saveSurgeon(Request $request): JsonResponse
    {
        try {
            $controller = new SaveSurgeonController($this->repository);
            $assistant = $controller->__invoke(
                $request->input('id_assistant'),
                $request->input('ids_surgeon'),
            );
            return ApiResponse::Created(['assistant' => $assistant]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getSurgeons(Request $request): JsonResponse
    {
        try {
            $controller = new GetSurgeonAssistantController($this->repository);
            $surgeons = $controller->__invoke(
                $request->input('id_assistant'),
            );
            return ApiResponse::Ok(['surgeons' => $surgeons]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }


    public function getPermissionAssistant(Request $request): JsonResponse
    {
        try {
            return ApiResponse::Ok(['permissions' => Permission::where('guard_name', 'assistant')->get()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
