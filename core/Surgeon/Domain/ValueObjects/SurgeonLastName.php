<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonLastName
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
