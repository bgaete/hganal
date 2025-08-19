<?php


namespace Core\PavilionReservation\Infrastructure\Controllers;


use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;

class CancelPavilionReservationController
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

    public function __invoke(int $pavilionReservationId, string $justification): bool
    {

        return $this->repository->cancelPavilionReservation($pavilionReservationId, $justification);
    }
}
