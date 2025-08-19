<?php


namespace Core\Admin\Domain\ValueObjects;


final class AdminPassword
{
    private $value;

    public function __construct(string $password)
    {
        $this->value = $password;
    }

    public function value(): string
    {
        return $this->value;
    }
}
