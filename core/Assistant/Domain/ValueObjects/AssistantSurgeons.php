<?php

namespace Core\Assistant\Domain\ValueObjects;

class AssistantSurgeons
{
    private $value;

    public function __construct($surgeons)
    {
        $this->value = $surgeons;
    }

    public function value()
    {
        return $this->value;
    }
}
