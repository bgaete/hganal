<?php


namespace Core\Assistant\Domain\ValueObjects;


final class AssistantPhone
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
