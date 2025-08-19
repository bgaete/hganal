<?php


namespace Core\SurgicalTable\Domain\ValueObjects;

use InvalidArgumentException;

final class SurgicalTableAnesthetistName
{
    private $value;

    /**
     * SurgicalTableAnesthetistName constructor.
     * @param string $anesthetistName
     * @throws InvalidArgumentException
     */
    public function __construct(string $anesthetistName)
    {
        $this->value = $anesthetistName;
    }

    public function value(): string
    {
        return $this->value;
    }

}

