<?php

namespace App\Http\Controllers\Api\V1\Admin;

use Core\SurgeonAssistant\Infrastructure\Controllers\GetSurgeonWithoutAssistantController;
use Core\SurgeonAssistant\Infrastructure\Repositories\EloquentSurgeonAssistantRepository;
use Illuminate\Http\JsonResponse;
use Willywes\ApiResponse\ApiResponse;

class SurgeonAssistantController
{
    private $repository;

    /**
     * AssistantController constructor.
     * @param EloquentSurgeonAssistantRepository $repository
     */
    public function __construct(EloquentSurgeonAssistantRepository $repository)
    {
        $this->repository = $repository;
    }

    public function index(): JsonResponse
    {
        //   try {
        $controller = new GetSurgeonWithoutAssistantController($this->repository);
        return ApiResponse::Ok(['surgeons' => $controller->__invoke()]);
        // } catch (Exception $exception) {
        //      return ApiResponse::InternalServerError(ApiHelper::handleShowError($exception));

        //}
    }
}
