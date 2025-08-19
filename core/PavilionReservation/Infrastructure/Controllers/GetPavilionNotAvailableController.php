<?php


namespace Core\PavilionReservation\Infrastructure\Controllers;


use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;

class GetPavilionNotAvailableController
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

    public function __invoke(int $id ,string $date, int $pavilionId, int $surgeonId): array
    {
        return $this->repository->getAllPavilionNotAvailable($id, $date, $pavilionId, $surgeonId);
    }
}
