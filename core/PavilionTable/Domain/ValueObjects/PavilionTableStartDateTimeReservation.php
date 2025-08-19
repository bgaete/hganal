<?php

namespace Core\PavilionTable\Domain\ValueObjects;

use InvalidArgumentException;
use DateTime;

class PavilionTableStartDateTimeReservation
{
    private string $value;

    /**
     * PavilionTableStartDateTimeReservation constructor.
     * @param string $startDatetimeReservation
     * @throws InvalidArgumentException
     */
    public function __construct(string $startDatetimeReservation)
    {
        $this->value = $startDatetimeReservation;
    }

    /**
     * Devuelve el valor de la fecha y hora.
     * @return string
     */
    public function value(): string
    {
        return $this->value;
    }

    /**
     * Verifica si la fecha y hora tienen un formato válido.
     * @param string $dateTime
     * @return bool
     */
    private function isValidDateTime(string $dateTime): bool
    {
        $d = DateTime::createFromFormat('H:i', $dateTime);
        return $d && $d->format('H:i') === $dateTime;
    }
}
