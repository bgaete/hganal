<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\PavilionReservation\Application\DeleteScheduleBlockUseCase;
use Core\PavilionReservation\Application\DeleteSurgeonUseCase;
use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;

class DeletePavilionReservationController
{
    private $repository;

    /**
     * constructor.
     * @param EloquentPavilionReservationRepository $repository
     */
    public function __construct(EloquentPavilionReservationRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $pavilionReservationId): bool
    {

        return $this->repository->deletePavilionReservation($pavilionReservationId);
    }
}
