<?php


namespace Core\Pavilion\Domain\Entities;


use Core\Pavilion\Domain\ValueObjects\PavilionAnesthetistName;
use Core\Pavilion\Domain\ValueObjects\PavilionId;
use Core\Pavilion\Domain\ValueObjects\Pavilioncode;
use Core\Pavilion\Domain\ValueObjects\PavilionPavilion;
use Core\Pavilion\Domain\ValueObjects\Pavilionname;
use Core\Pavilion\Domain\ValueObjects\PavilionStartDatetimeReservation;
use Core\Pavilion\Domain\ValueObjects\Paviliondescription;

final class Pavilion
{
    private $id;
    private $code;
    private $name;
    private $description;
    private $isActive;
    private $clinicId;

    public function __construct(
        string  $code,
        string $name,
        string $description,
        bool $is_active,
        int $id = null,
        int $clinicId = null
    )
    {
        $this->id = $id;
        $this->code = $code;
        $this->name = $name;
        $this->description = $description;
        $this->isActive = $is_active;
        $this->clinicId = $clinicId;
    }


    public function getId(): int
    {
        return $this->id;
    }

    public function getCode(): string
    {
        return $this->code;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getDescription(): string
    {
        return $this->description;
    }

    public function getIsActive(): string
    {
        return $this->isActive;
    }

    public function getClinicId(): string
    {
        return $this->clinicId;
    }
    
}
