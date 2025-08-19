<?php


namespace Core\SurgicalTable\Domain\ValueObjects;

use InvalidArgumentException;

final class SurgicalTableStartDatetimeReservation
{
    private $value;

    /**
     * SurgicalTableStartDatetimeReservation constructor.
     * @param string $starDatetimeReservation
     * @throws InvalidArgumentException
     */
    public function __construct(string $starDatetimeReservation)
    {
        $this->value = $starDatetimeReservation;
    }

    public function value(): string
    {
        return $this->value;
    }

}

