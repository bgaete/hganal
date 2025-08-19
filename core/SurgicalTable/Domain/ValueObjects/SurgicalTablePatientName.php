<?php


namespace Core\SurgicalTable\Domain\ValueObjects;

use InvalidArgumentException;

final class SurgicalTablePatientName
{
    private $value;

    /**
     * SurgicalTablePatientFirstName constructor.
     * @param string $firstName
     * @throws InvalidArgumentException
     */
    public function __construct(string $firstName)
    {
        $this->value = $firstName;
    }

    public function value(): string
    {
        return $this->value;
    }

}

