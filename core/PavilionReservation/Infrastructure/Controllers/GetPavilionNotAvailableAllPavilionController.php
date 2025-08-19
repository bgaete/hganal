<?php


namespace Core\PavilionReservation\Infrastructure\Controllers;


use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;

class GetPavilionNotAvailableAllPavilionController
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

    public function __invoke(int $id ,string $date, int $surgeonId): array
    {
        return $this->repository->getAllPavilionNotAvailableAllPavilion($id, $date , $surgeonId);
    }
}
