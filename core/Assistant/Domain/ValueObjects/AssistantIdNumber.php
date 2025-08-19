<?php

namespace Core\Assistant\Domain\ValueObjects;

class AssistantIdNumber
{
    private $value;

    public function __construct(string $idNumber)
    {
        $this->value = $idNumber;
    }

    public function value(): string
    {
        return $this->value;
    }

}
