<?php

namespace Core\PavilionReservation\Domain\Entities;

class TotalsEntity
{
    public $sub_total;
    public $total_discount_procedure;
    public $discount_anesthesia;
    public $total_extra_time;
    public $total;


    public function __construct( $sub_total, $total_discount_procedure, $discount_anesthesia, $total_extra_time, $total)
    {

        $this->sub_total=$sub_total;
        $this->total_discount_procedure=$total_discount_procedure;
        $this->discount_anesthesia=$discount_anesthesia;
        $this->total_extra_time=$total_extra_time;
        $this->total=$total;
    }
}
