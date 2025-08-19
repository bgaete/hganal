<?php

namespace Core\PavilionReservation\Infrastructure\Controllers;

use Core\PavilionReservation\Domain\Entities\PatientEntity;
use Core\PavilionReservation\Application\UseCases\FindPatientUseCase;
use Core\PavilionReservation\Domain\Entities\PavilionReservationEntity;
use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Willywes\ApiResponse\ApiResponse;

class PavilionReservationController
{

    private $repository;

    public function __construct(EloquentPavilionReservationRepository $pavilionReservationRepository)
    {
        $this->repository = $pavilionReservationRepository;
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
            return ApiResponse::InternalServerError(null, $exception->getMessage());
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

