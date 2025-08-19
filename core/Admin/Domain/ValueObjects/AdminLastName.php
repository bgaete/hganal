<?php


namespace Core\Admin\Domain\ValueObjects;


final class AdminLastName
{
    private $value;

    public function __construct(string $lastName)
    {
        $this->value = $lastName;
    }

    public function value(): string
    {
        return $this->value;
    }
}
