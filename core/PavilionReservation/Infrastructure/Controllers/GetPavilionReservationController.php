<?php

namespace Core\PavilionReservation\Infrastructure\Controllers;

use Core\PavilionReservation\Domain\Entities\PavilionReservationEntity;
use Core\PavilionReservation\Infrastructure\Repositories\EloquentPavilionReservationRepository;
use Illuminate\Support\Facades\Log;

class GetPavilionReservationController
{
    private $repository;

    public function __construct(EloquentPavilionReservationRepository $pavilionReservationRepository)
    {
        $this->repository = $pavilionReservationRepository;
    }

    public function getPavilionReservationAccepted():array
    {
        $pavilion_reservation = $this->repository->getPavilionReservationAccepted();
        return $pavilion_reservation;
    }

    public function getPavilionReservationAll():array
    {
        $pavilion_reservation = $this->repository->getPavilionReservationAll();
        return $pavilion_reservation;
    }
}
