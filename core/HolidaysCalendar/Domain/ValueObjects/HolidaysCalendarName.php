<?php

namespace Core\HolidaysCalendar\Domain\ValueObjects;

class HolidaysCalendarName
{
    private $value;

    public function __construct(string $name)
    {
        $this->value = $name;
    }

    public function value(): string
    {
        return $this->value;
    }

}
