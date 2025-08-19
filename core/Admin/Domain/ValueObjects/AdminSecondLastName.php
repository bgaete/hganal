<?php


namespace Core\Admin\Domain\ValueObjects;


final class AdminSecondLastName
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
