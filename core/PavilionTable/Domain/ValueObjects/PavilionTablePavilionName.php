<?php

namespace Core\PavilionTable\Domain\ValueObjects;
use InvalidArgumentException;

class PavilionTablePavilionName
{
    private $value;

    /**
     * PavilionTablePavilionName constructor.
     * @param string $name
     * @throws InvalidArgumentException
     */
    public function __construct(string $name)
    {
        $this->value = $name;
    }

    public function value(): string
    {
        return $this->value;
    }
}
