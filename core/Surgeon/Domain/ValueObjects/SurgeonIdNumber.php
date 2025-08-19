<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonIdNumber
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
