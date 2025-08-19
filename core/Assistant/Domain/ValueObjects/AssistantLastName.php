<?php


namespace Core\Assistant\Domain\ValueObjects;


final class AssistantLastName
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
