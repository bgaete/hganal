<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonPhone
{
    private $value;

    public function __construct(?string $phone)
    {
        $this->value = $phone;
    }

    public function value(): string
    {
        return $this->value;
    }
}
