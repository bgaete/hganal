<?php

namespace Core\PavilionReservation\Domain\Entities;


class ProcedureEntity
{
    public $id;
    public $name;
    public $code;
    public $time_block;
    public $price_base;
    public $price_anesthetist;
    public $combined_surgery;
    public $is_hospitalized;
    public $is_active;
    public $procedure_category_id;


    public function __construct($id,
                                $name,
                                $code,
                                $time_block,
                                $price_base,
                                $price_anesthetist,
                                $combined_surgery,
                                $is_hospitalized,
                                $is_active,
                                $procedure_category_id)
    {
        $this->id=$id;
        $this->name=$name;
        $this->code=$code;
        $this->time_block=$time_block;
        $this->price_base=$price_base;
        $this->price_anesthetist=$price_anesthetist;
        $this->combined_surgery=$combined_surgery;
        $this->is_hospitalized=$is_hospitalized;
        $this->is_active=$is_active;
        $this->procedure_category_id=$procedure_category_id;
    }
}
