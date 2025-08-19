<?php

namespace Core\Surgeon\Domain\Entities;

class DiscountProcedureEntity
{
    public $id;
    public $name;
    public $code;
    public $abbreviation;


    public function __construct($id,
                                $name,
                                $code,
                                $abbreviation)
    {
        $this->id=$id;
        $this->name=$name;
        $this->code=$code;
        $this->abbreviation =$abbreviation;
    }
}
