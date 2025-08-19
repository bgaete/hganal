<?php


namespace Core\Surgeon\Domain\ValueObjects;


final class SurgeonPhotoUrl
{

    private $value;

    public function __construct(?string $photoUrl)
    {
        $this->value = $photoUrl;
    }

    public function value(): ?string
    {
        return $this->value;
    }
}
