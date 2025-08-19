<?php


namespace Core\Assistant\Domain\ValueObjects;


final class AssistantSecondLastName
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
