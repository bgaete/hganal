<?php

namespace Core\PavilionReservation\Domain\Interfaces;


use Core\PavilionReservation\Domain\Entities\TotalsEntity;

interface VerificationInterface
{
    public function calculateTimeBox(array $procedures_ids): array;

    public function totals(array $procedureIds, bool $requireAnesthesia, string $roomType, int $dayHospitalized, string $timeSurgeon): ?TotalsEntity;

}
