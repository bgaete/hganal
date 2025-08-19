<?php


namespace Core\Admin\Domain\ValueObjects;


final class AdminPhone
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
