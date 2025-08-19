<?php

namespace Core\PavilionRequest\Domain\Entities;

class RoomEntity
{
    public $id;
    public $code;
    public $type;
    public $price;

    public function __construct($id, $code , $type, $price)
    {
        $this->id= $id;
        $this->code = $code;
        $this->type = $type;
        $this->price = $price;
    }
}