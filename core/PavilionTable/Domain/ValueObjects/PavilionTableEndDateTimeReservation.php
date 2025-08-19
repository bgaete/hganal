<?php

namespace Core\PavilionTable\Domain\ValueObjects;
use InvalidArgumentException;

class PavilionTableEndDateTimeReservation
{
    private $value;

    /**
     * PavilionTableEndDatetimeReservation constructor.
     * @param string $endDatetimeReservation
     * @throws InvalidArgumentException
     */
    public function __construct(string $endDatetimeReservation)
    {
        $this->value = $endDatetimeReservation;
    }

    public function value(): string
    {
        return $this->value;
    }

}
