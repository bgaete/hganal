<?php


namespace Core\Clinic\Domain\Entities;

use Core\Clinic\Domain\ValueObjects\ClinicId;
use Core\Clinic\Domain\ValueObjects\ClinicName;
use Core\Clinic\Domain\ValueObjects\ClinicAddress;
use Core\Clinic\Domain\ValueObjects\ClinicColor;
use Core\Clinic\Domain\ValueObjects\Abreviation;
use Core\Clinic\Domain\ValueObjects\Phone;
use Core\Clinic\Domain\ValueObjects\Email;
use Core\Clinic\Domain\ValueObjects\Pavilions;
use Core\Clinic\Domain\ValueObjects\Surgeons;



final class Clinic
{
    private $id;
    private $name;
    private $address;
    private $color;
    private $abreviation;
    private $phone;
    private $email;

    

    public function __construct(
        int $id,
        string $name,
        string $address,
        string $color,
        string $abreviation,
        string $phone,
        string $email
    )
    {
        $this->id = $id;
        $this->name = $name;
        $this->address = $address;
        $this->color = $color;
        $this->abreviation = $abreviation;
        $this->phone = $phone;
        $this->email = $email;

    }


    public function getId(): int
    {
        return $this->id;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getAddress(): string
    {
        return $this->address;
    }

    public function getColor(): string
    {
        return $this->color;
    }

    public function getAbreviation(): string
    {
        return $this->abreviation;
    }

    public function getPhone(): string
    {
        return $this->phone;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    
}
