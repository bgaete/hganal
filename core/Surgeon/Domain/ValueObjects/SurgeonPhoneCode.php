<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonPhoneCode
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
