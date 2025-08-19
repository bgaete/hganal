<?php

namespace Core\PavilionReservation\Application\UseCases;

use Core\PavilionReservation\Domain\Entities\PatientEntity;
use Core\PavilionReservation\Domain\Interfaces\PavilionReservationInterface;

final class FindPatientUseCase
{
    private $repository;

    public function __construct(PavilionReservationInterface $pavilionReservationRepository)
    {
        $this->repository = $pavilionReservationRepository;
    }

    public function __invoke(string $id_number)//: ?PatientEntity
    {
      return $this->repository->findPatientByIdNumber($id_number);
    }
}
