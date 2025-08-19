<?php

namespace Core\HolidaysCalendar\Domain\Entities;

use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarDate;
use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarName;

class HolidaysCalendarEntity
{
    private $name;
    private $date;

    public function __construct(
        HolidaysCalendarName $name,
        HolidaysCalendarDate $date
    ){
        $this->name = $name;
        $this->date = $date;
    }

    public function name(): HolidaysCalendarName
    {
        return $this->name;
    }

    public function date(): HolidaysCalendarDate
    {
        return $this->date;
    }
}
