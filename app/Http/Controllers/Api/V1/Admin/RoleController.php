<?php

namespace App\Http\Controllers\Api\V1\Admin;


use App\Http\Controllers\Api\ApiHelper;
use App\Http\Controllers\Controller;
use App\Models\Role;
use Core\Role\Infrastructure\Repositories\EloquentRoleRepository;
use Core\Surgeon\Infrastructure\Controllers\SaveAcademicBackgroundController;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Spatie\Permission\Models\Permission;
use Willywes\ApiResponse\ApiResponse;

class RoleController extends Controller
{

    private $repository;

    /**
     * AdminController constructor.
     * @param EloquentRoleRepository $repository
     */
    public function __construct(EloquentRoleRepository $repository)
    {
        $this->repository = $repository;
    }

    public function index(): JsonResponse
    {
        try {
            $eloquentRoles = Role::all();
            return ApiResponse::Ok(['roles' => $eloquentRoles]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(Request $request): JsonResponse
    {

        try {
            $rules = [
                'name' => 'required|unique:roles,name',
                'permissions' => 'required'
            ];

            $messages = [
                'name.required' => 'Nombre del rol es requerido',
                'name.unique' => 'Nombre del rol ya se encuentra registrado',
                'permissions.required' => 'Se requiere al menos un permiso',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {
                $object = Role::create(['name' => $request->name]);
                $object->syncPermissions(array_column($request->permissions, 'name') ?? []);

                return ApiResponse::Ok(['roles' => $object]);
            } else {
                return ApiResponse::JsonError(null, $validator->errors());

            }
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id)
    {

        try {
            $object = Role::with('permissions')->find($id);
            if (!$object) {
                return ApiResponse::JsonError(null, 'Rol no encontrado.');
            }
            return ApiResponse::Ok(['roles' => $object]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        try {
            $object = Role::find($id);

            if (!$object) {
                return ApiResponse::JsonError(null, 'Rol no encontrado.');
            }
            $rules = [
                'name' => 'required|unique:roles,name,' . $id,
            ];
            $messages = [
                'name.required' => 'Nombre del rol es requerido',
                'name.unique' => 'Nombre del rol ya se encuentra registrado',
            ];

            $validator = Validator::make($request->all(), $rules, $messages);

            if ($validator->passes()) {
                $object->update(['name' => $request->name]);
                $object->syncPermissions(array_column($request->permissions, 'name') ?? []);
                if ($object) {
                    return ApiResponse::Ok(['roles' => $object]);
                }
                return ApiResponse::JsonError(null, 'Error inesperado al modificar el rol.');
            } else {
                return ApiResponse::JsonError(null, $validator->errors());
            }
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function getAllPermissions()
    {
        try {
            $permissions = Permission::where('guard_name', 'admin')->get();
            $groups = $permissions->pluck('public_group')->unique()->toArray();
            return ApiResponse::Ok(['permissions' => $permissions,
                'groups' => $groups]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id): JsonResponse
    {
        try {
            $rol = Role::with('permissions')->find($id);
            $rol->syncPermissions([]);
            return ApiResponse::Ok(['rol' => $rol->delete()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }
}
