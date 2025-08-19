<?php


namespace Core\SurgicalTable\Domain\ValueObjects;

use InvalidArgumentException;

final class SurgicalTablePavilion
{
    private $value;

    /**
     * SurgicalTablePavilion constructor.
     * @param string $pavilion
     * @throws InvalidArgumentException
     */
    public function __construct(string $pavilion)
    {
        $this->value = $pavilion;
    }

    public function value(): string
    {
        return $this->value;
    }

}

