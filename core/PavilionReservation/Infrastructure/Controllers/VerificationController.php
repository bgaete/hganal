<?php

namespace Core\PavilionReservation\Infrastructure\Controllers;

use Core\PavilionReservation\Application\UseCases\EstimatePriceUseCase;
use Core\PavilionReservation\Domain\Entities\TotalsEntity;
use Core\PavilionReservation\Infrastructure\Repositories\VerificationRepository;
use Exception;
use Illuminate\Http\JsonResponse;
use Willywes\ApiResponse\ApiResponse;

class VerificationController
{

    private $repository;

    public function __construct(VerificationRepository $verificationRepository)
    {
        $this->repository = $verificationRepository;
    }

    public function calculateTimeBox(array $procedures_ids): JsonResponse
    {
        try {
            $response = $this->repository->calculateTimeBox($procedures_ids);
            return ApiResponse::Ok($response);

        } catch (Exception $exception) {
            return ApiResponse::InternalServerError();
        }
    }


    public function totals(array $proceduresIds,
                           bool $requireAnesthesia,
                           string $roomType,
                           int $dayHospitalized,
                           string $timeSurgeon
    ): ?TotalsEntity
    {
        $response = $this->repository->totals($proceduresIds,
                                            $requireAnesthesia,
                                            $roomType,
                                            $dayHospitalized,
                                            $timeSurgeon
                                        );
        return $response;
    }


}
