<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonBirthdate
{
    private $value;

    public function __construct(?string $birthdate)
    {
        $this->value = $birthdate;
    }

    public function value(): ?string
    {
        return $this->value;
    }
}
