<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonSecondLastName
{
    private $value;

    public function __construct(string $secondLastName)
    {
        $this->value = $secondLastName;
    }

    public function value(): string
    {
        return $this->value;
    }
}
