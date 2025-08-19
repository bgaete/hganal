<?php


namespace Core\Assistant\Domain\ValueObjects;


final class AssistantPhoneCode
{
    private $value;

    public function __construct(?string $phoneCode)
    {
        $this->value = $phoneCode;
    }

    public function value(): string
    {
        return $this->value;
    }
}
