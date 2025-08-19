<?php


namespace Core\SurgicalTable\Domain\ValueObjects;

use InvalidArgumentException;

final class SurgicalTableSurgeonName
{
    private $value;

    /**
     * SurgicalTableSurgeonName constructor.
     * @param string $surgeonName
     * @throws InvalidArgumentException
     */
    public function __construct(string $surgeonName)
    {
        $this->value = $surgeonName;
    }

    public function value(): string
    {
        return $this->value;
    }

}

