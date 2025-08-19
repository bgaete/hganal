<?php


namespace Core\Admin\Domain\ValueObjects;


final class AdminPhoneCode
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
