<?php

namespace Core\PavilionTable\Domain\ValueObjects;
use InvalidArgumentException;

class PavilionTableDate
{
    private $value;

    /**
     * PavilionTableDate constructor.
     * @param string $pavilionTableDate
     * @throws InvalidArgumentException
     */
    public function __construct(string $pavilionTableDate)
    {
        $this->value = $pavilionTableDate;
    }

    public function value(): string
    {
        return $this->value;
    }
}
