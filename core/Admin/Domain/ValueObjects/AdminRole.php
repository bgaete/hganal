<?php

namespace Core\Admin\Domain\ValueObjects;

class AdminRole
{
    private $value;

    public function __construct(string $role)
    {
        $this->value = $role;
    }

    public function value(): string
    {
        return $this->value;
    }
}

