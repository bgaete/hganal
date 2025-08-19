<?php


namespace Core\Surgeon\Domain\ValueObjects;

use Core\Shared\IdNumberTypes;

class SurgeonIdNumberType
{

    private $value;

    public function __construct(string $idNumberType)
    {
        $this->value = IdNumberTypes::GET($idNumberType);
    }

    public function value(): string
    {
        return $this->value;
    }
}
