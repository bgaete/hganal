<?php

namespace Core\PavilionReservation\Application\UseCases;

use Core\PavilionReservation\Domain\Entities\PavilionReservationEntity;
use Core\PavilionReservation\Domain\Interfaces\PavilionReservationInterface;

class GetByIdPavilionReservationUseCase
{
    private $repository;

    /**
     * GetByIdPavilionReservationUseCase constructor.
     * @param PavilionReservationInterface $repository
     */
    public function __construct(PavilionReservationInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $pavilionReservationId): ?PavilionReservationEntity
    {

        return $this->repository->find($pavilionReservationId);

    }
}
