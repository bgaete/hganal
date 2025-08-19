<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonAcronym
{
    private $value;

    public function __construct(string $acronym)
    {
        $this->value = $acronym;
    }

    public function value(): string
    {
        return $this->value;
    }
}
