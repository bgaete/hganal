<?php

namespace Core\PavilionTable\Domain\ValueObjects;

class PavilionTableAdditionalSurgeonTeams
{
    private $value;

    /**
     * PavilionTableAdditionalSurgeonTeams constructor.
     * @param array $surgeonAdditionalTeams
     * @throws InvalidArgumentException
     */
    public function __construct($surgeonAdditionalTeams)
    {
        $this->value = $surgeonAdditionalTeams;
    }

    public function value()
    {
        return $this->value;
    }
}
