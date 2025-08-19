<?php


namespace Core\Surgeon\Domain\ValueObjects;


use Illuminate\Http\UploadedFile;

final class SurgeonPhoto
{
    private $value;

    public function __construct(?UploadedFile  $photo)
    {
        $this->value = $photo;
    }

    public function value(): ?UploadedFile
    {
        return $this->value;
    }
}
