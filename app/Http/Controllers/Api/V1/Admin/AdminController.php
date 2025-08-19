<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Api\ApiHelper;
use App\Packages\Hydra\Actions\Auth\HydraPasswordRegister;
use Core\Admin\Infrastructure\Controllers\CreateAdminController;
use Core\Admin\Infrastructure\Controllers\DeleteAdminController;
use Core\Admin\Infrastructure\Controllers\GetAdminController;
use Core\Admin\Infrastructure\Controllers\GetAllAdminController;
use Core\Admin\Infrastructure\Controllers\UpdateAdminController;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;
use Illuminate\Http\JsonResponse;
use Exception;
use Illuminate\Http\Request;
use Willywes\ApiResponse\ApiResponse;

class AdminController
{
    private $repository;

    /**
     * AdminController constructor.
     * @param EloquentAdminRepository $repository
     */
    public function __construct(EloquentAdminRepository $repository)
    {
        $this->repository = $repository;
    }

    public function index(): JsonResponse
    {
        try {
            $controller = new GetAllAdminController($this->repository);
            return ApiResponse::Ok(['admins' => $controller->__invoke()]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function show($id): JsonResponse
    {
        try {
            $controller = new GetAdminController($this->repository);
            return ApiResponse::Ok(['admin' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            $controller = new CreateAdminController($this->repository);
            $admin = $controller->__invoke(
                $request->input('first_name'),
                $request->input('last_name'),
                $request->input('second_last_name') ?? ' ',
                $request->input('email'),
                $request->input('role'),
                $request->input('password')
            );

            return ApiResponse::Created(['admin' => $admin]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        try {
            $controller = new UpdateAdminController($this->repository);
            $admin = $controller->__invoke(
                intval($id),
                $request->input('first_name'),
                $request->input('last_name'),
                $request->input('second_last_name') ?? ' ',
                $request->input('email'),
                $request->input('role'),
                $request->input('password') ?? null
            );
            return ApiResponse::Created(['admin' => $admin]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

    public function destroy($id): JsonResponse
    {
        try {
            $controller = new DeleteAdminController($this->repository);
            return ApiResponse::Ok(['Admin' => $controller->__invoke(intval($id))]);
        } catch (Exception $exception) {
            return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));
        }
    }

}
