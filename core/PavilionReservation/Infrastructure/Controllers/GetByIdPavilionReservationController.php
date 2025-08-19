<?php


namespace Core\PavilionReservation\Infrastructure\Controllers;


use Core\PavilionReservation\Domain\Entities\PavilionReservationEntity;
use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;
use Core\PavilionReservation\Application\UseCases\GetByIdPavilionReservationUseCase;

class GetByIdPavilionReservationController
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

    public function __invoke(int $id): ?PavilionReservationEntity
    {
        $getByIdUseCase = new GetByIdPavilionReservationUseCase($this->repository);
        return $getByIdUseCase->__invoke($id);
    }
}
