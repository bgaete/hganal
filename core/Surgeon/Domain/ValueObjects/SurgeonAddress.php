<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonAddress
{
    private $value;

    public function __construct(?string $address)
    {
        $this->value = $address;
    }

    public function value(): string
    {
        return $this->value;
    }
}
