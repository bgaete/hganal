<?php


namespace Core\PavilionReservation\Infrastructure\Repositories;


use App\Models\Procedure;
use Core\PavilionReservation\Domain\Entities\TotalsEntity;
use Core\Shared\Domain\DateHelper;
use Core\PavilionReservation\Domain\Interfaces\VerificationInterface;
use Core\PavilionReservation\Infrastructure\Repositories\Eloquent\EloquentVerification;

class VerificationRepository implements VerificationInterface
{
    private $eloquent;

    public function __construct()
    {
        $this->eloquent = new EloquentVerification();
    }

    public function calculateTimeBox(array $procedures_ids): array
    {
        $response = $this->eloquent->calculateTimeBox($procedures_ids);
        return $response;
    }

    public function totals(array $procedureIds, bool $requireAnesthesia, string $roomType, int $dayHospitalized, string $timeSurgeon): ?TotalsEntity
    {

        $response = $this->eloquent->totals($procedureIds, $requireAnesthesia, $roomType, $dayHospitalized, $timeSurgeon);
        return $response;
    }


}
