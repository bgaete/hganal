<?php

namespace Core\PavilionTable\Domain\ValueObjects;

use InvalidArgumentException;

class PavilionTableSurgeon
{
    private $value;

    /**
     * PavilionTableSurgeon constructor.
     * @param object $surgeon
     * @throws InvalidArgumentException
     */
    public function __construct($surgeon)
    {
        $this->value = $surgeon;
    }

    public function value()
    {
        return $this->value;
    }
}
