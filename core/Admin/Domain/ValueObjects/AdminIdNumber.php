<?php

namespace Core\Admin\Domain\ValueObjects;

class AdminIdNumber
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
