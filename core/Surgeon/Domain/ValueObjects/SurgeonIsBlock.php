<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonIsBlock
{
    private $value;

    public function __construct(bool $value = false)
    {
        $this->value = $value;
    }

    public function value(): bool
    {
        return $this->value;
    }
}
