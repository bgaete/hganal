<?php


namespace Core\PavilionReservation\Infrastructure\Controllers;


use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;

class GetPavilionNotAvailableAllPavilionRangeDateController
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

    public function __invoke(int $id ,string $start_date, string $end_date, int $surgeonId): array
    {
        return $this->repository->getAllPavilionNotAvailableAllPavilionRangeDate($id, $start_date, $end_date , $surgeonId);
    }
}
