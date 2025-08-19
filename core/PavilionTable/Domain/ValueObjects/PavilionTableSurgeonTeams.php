<?php

namespace Core\PavilionTable\Domain\ValueObjects;

use InvalidArgumentException;

class PavilionTableSurgeonTeams
{
    private $value;

    /**
     * PavilionTableSurgeonTeams constructor.
     * @param array $surgeonTeams
     * @throws InvalidArgumentException
     */
    public function __construct($surgeonTeams)
    {
        $this->value = $surgeonTeams;
    }

    public function value()
    {
        return $this->value;
    }
}
