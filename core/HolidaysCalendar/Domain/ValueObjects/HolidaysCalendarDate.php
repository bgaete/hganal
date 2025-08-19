<?php

namespace Core\HolidaysCalendar\Domain\ValueObjects;

class HolidaysCalendarDate
{
    private $value;

    public function __construct(?string $date)
    {
        $this->value = $date;
    }

    public function value(): ?string
    {
        return $this->value;
    }
}
