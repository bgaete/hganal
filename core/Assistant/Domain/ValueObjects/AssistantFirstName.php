<?php

namespace Core\Assistant\Domain\ValueObjects;

class AssistantFirstName
{
    private $value;

    public function __construct(string $firstName)
    {
        $this->value = $firstName;
    }

    public function value(): string
    {
        return $this->value;
    }
}
