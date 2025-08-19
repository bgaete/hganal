<?php


namespace Core\SurgicalTable\Domain\ValueObjects;

use InvalidArgumentException;

final class SurgicalTableProceduresName
{
    private $value;

    /**
     * SurgicalTableProceduresName constructor.
     * @param string $proceduresName
     * @throws InvalidArgumentException
     */
    public function __construct(string $proceduresName)
    {
        $this->value = $proceduresName;
    }

    public function value(): string
    {
        return $this->value;
    }

}

