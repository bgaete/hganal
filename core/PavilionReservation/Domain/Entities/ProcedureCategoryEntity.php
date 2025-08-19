<?php

namespace Core\PavilionReservation\Domain\Entities;

class ProcedureCategoryEntity
{
    public $id;
    public $code;
    public $is_active;
    public $name;


    public function __construct($id,
                                $code,
                                $name,
                                $is_active
    )
    {
        $this->id = $id;
        $this->code = $code;
        $this->name = $name;
        $this->is_active = $is_active;


    }
}

