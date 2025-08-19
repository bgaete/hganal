<?php

namespace Core\PavilionTable\Domain\Entities;


class PavilionTableMonth
{
    public $day;
    public $date;
    public $reservation;

    public function __construct($day, $date, $reservation)
    {
        $this->day=$day;
        $this->date=$date;
        $this->reservation=$reservation;
    }
}
