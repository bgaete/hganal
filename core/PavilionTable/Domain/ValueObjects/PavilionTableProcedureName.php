<?php

namespace Core\PavilionTable\Domain\ValueObjects;

use InvalidArgumentException;

class PavilionTableProcedureName
{
    private $value;

    /**
     * PavilionTableProceduresName constructor.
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
