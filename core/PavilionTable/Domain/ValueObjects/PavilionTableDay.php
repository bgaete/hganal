<?php

namespace Core\PavilionTable\Domain\ValueObjects;

class PavilionTableDay
{
    private $value;

    /**
     * PavilionTableDay constructor.
     * @param string $pavilionTableDay
     * @throws InvalidArgumentException
     */
    public function __construct(string $pavilionTableDay)
    {
        $this->value = $pavilionTableDay;
    }

    public function value(): string
    {
        return $this->value;
    }
}
