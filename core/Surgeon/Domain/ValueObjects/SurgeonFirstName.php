<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonFirstName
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
