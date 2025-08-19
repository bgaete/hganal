<?php


namespace Core\Assistant\Domain\ValueObjects;

use Core\Shared\IdNumberTypes;

class AssistantIdNumberType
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
