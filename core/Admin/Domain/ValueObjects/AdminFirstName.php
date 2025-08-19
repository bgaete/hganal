<?php

namespace Core\Admin\Domain\ValueObjects;

class AdminFirstName
{
    private $value;

    public function __construct(string $firstName)
    {
        $this->value = $firstName;
    }

    public function value(): string
    {
        return $this->value;
    }
}
