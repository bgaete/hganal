<?php

namespace Core\PavilionReservation\Domain\Entities;

class PavilionEntity
{
    public $id;
    public $code;
    public $created_at;
    public $description;
    public $name;
    public $updated_at;

    public function __construct($id, $code ,$created_at ,$description, $name ,$updated_at)
    {
        $this->id= $id;
        $this->code = $code;
        $this->created_at = $created_at;
        $this->description = $description;
        $this->name = $name;
        $this->updated_at = $updated_at;
    }
}
