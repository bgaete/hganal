<?php

namespace Core\Assistant\Domain\Entities;

use Core\Assistant\Domain\ValueObjects\AssistantId;
use Core\Assistant\Domain\ValueObjects\AssistantEmail;
use Core\Assistant\Domain\ValueObjects\AssistantIdNumber;
use Core\Assistant\Domain\ValueObjects\AssistantIdNumberType;
use Core\Assistant\Domain\ValueObjects\AssistantFirstName;
use Core\Assistant\Domain\ValueObjects\AssistantSecondLastName;
use Core\Assistant\Domain\ValueObjects\AssistantPassword;
use Core\Assistant\Domain\ValueObjects\AssistantPhone;
use Core\Assistant\Domain\ValueObjects\AssistantPhoneCode;
use Core\Assistant\Domain\ValueObjects\AssistantLastName;
use Core\Assistant\Domain\ValueObjects\AssistantSurgeons;

class AssistantEntity
{
    private $id;
    private $idNumber;
    private $idNumberType;
    private $firstName;
    private $lastName;
    private $secondLastName;
    private $surgeons;
    private $email;
    private $phoneCode;
    private $phone;
    private $password;

    public function __construct(
        AssistantId $id,
        AssistantIdNumber $idNumber,
        AssistantIdNumberType $idNumberType,
        AssistantFirstName $firstName,
        AssistantLastName $lastName,
        AssistantSecondLastName $secondLastName,
        AssistantEmail $email,
        AssistantSurgeons $surgeons,
        AssistantPassword $password = null,
        AssistantPhoneCode $phoneCode,
        AssistantPhone $phone
    ){
        $this->id = $id;
        $this->idNumber = $idNumber;
        $this->idNumberType = $idNumberType;
        $this->firstName = $firstName;
        $this->lastName = $lastName;
        $this->secondLastName = $secondLastName;
        $this->email = $email;
        $this->surgeons = $surgeons;
        $this->phoneCode = $phoneCode;
        $this->phone = $phone;
        $this->password = $password;

    }

    public function id(): AssistantId
    {
        return $this->id;
    }

    public function idNumber(): AssistantIdNumber
    {
        return $this->idNumber;
    }

    public function idNumberType(): AssistantIdNumberType
    {
        return $this->idNumberType;
    }

    public function firstName(): AssistantFirstName
    {
        return $this->firstName;
    }

    public function lastName(): AssistantLastName
    {
        return $this->lastName;
    }

    public function secondLastName(): AssistantSecondLastName
    {
        return $this->secondLastName;
    }

    public function email(): AssistantEmail
    {
        return $this->email;
    }

    public function surgeons(): AssistantSurgeons
    {
        return $this->surgeons;
    }


    public function phoneCode(): AssistantPhoneCode
    {
        return $this->phoneCode;
    }

    public function phone(): AssistantPhone
    {
        return $this->phone;
    }

    public function password(): ?AssistantPassword
    {
        return $this->password;
    }
}

