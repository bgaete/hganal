<?php

namespace Core\PavilionTable\Domain\ValueObjects;

class PavilionTableReservation
{
    private $value;

    /**
     * PavilionTableReservation constructor.
     * @param array $reservation
     * @throws InvalidArgumentException
     */
    public function __construct(array $reservation)
    {
        $this->value = $reservation;
    }

    public function value(): array
    {
        return $this->value;
    }
}
