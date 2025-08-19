<?php

namespace Core\PavilionReservation\Domain\Interfaces;

use Core\PavilionReservation\Domain\Entities\PatientEntity;
use Core\PavilionReservation\Domain\Entities\PavilionReservationEntity;

interface PavilionReservationInterface
{
    public function findPatientByIdNumber(string $id_number): ?PatientEntity;

    public function findSurgeonTeamBySurgeonId(int $id_number):array;


    public function find(int $pavilion_reservation_id): ?PavilionReservationEntity;

}
