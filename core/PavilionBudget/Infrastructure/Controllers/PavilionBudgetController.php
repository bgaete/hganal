<?php

namespace Core\PavilionBudget\Infrastructure\Controllers;

use Core\PavilionBudget\Domain\Entities\PatientEntity;
use Core\PavilionBudget\Application\UseCases\FindPatientUseCase;
use Core\PavilionBudget\Domain\Entities\PavilionBudgetEntity;
use Core\PavilionBudget\Infrastructure\Repositories\EloquentPavilionBudgetRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Willywes\ApiResponse\ApiResponse;

class PavilionBudgetController
{

    private $repository;

    public function __construct(EloquentPavilionBudgetRepository $pavilionBudgetRepository)
    {
        $this->repository = $pavilionBudgetRepository;
    }

    /**
     * @return JsonResponse
     */
    public function resources(): JsonResponse
    {
        try {
            $response = $this->repository->getByIsActive();
            return ApiResponse::Ok($response);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }

    public function pavilionSchedulesWeekly(int $surgeon_id, string $date):JsonResponse
    {
        try {
            $response = $this->repository->getPavilionSchedulesWeekly($surgeon_id, $date);
            return ApiResponse::Ok($response);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }

    }

    public function findPatientByIdNumber(string $id_number): ?PatientEntity
    {
        $useCase = new FindPatientUseCase($this->repository);

        $patient = $useCase->__invoke($id_number);

        return $patient;
    }

    public function surgeonTeamBySurgeonId(int $id_number):JsonResponse
    {
        try {
            $surgeon_teams = $this->repository->findSurgeonTeamBySurgeonId($id_number);

            return ApiResponse::Ok($surgeon_teams);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }


}

