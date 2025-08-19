<?php


namespace Core\Surgeon\Domain\Entities;


use Core\Surgeon\Domain\ValueObjects\SurgeonAddress;
use Core\Surgeon\Domain\ValueObjects\SurgeonBirthdate;
use Core\Surgeon\Domain\ValueObjects\SurgeonDiscount;
use Core\Surgeon\Domain\ValueObjects\SurgeonEmail;
use Core\Surgeon\Domain\ValueObjects\SurgeonFirstName;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;
use Core\Surgeon\Domain\ValueObjects\SurgeonIdNumber;
use Core\Surgeon\Domain\ValueObjects\SurgeonIdNumberType;
use Core\Surgeon\Domain\ValueObjects\SurgeonIsBlock;
use Core\Surgeon\Domain\ValueObjects\SurgeonLastName;
use Core\Surgeon\Domain\ValueObjects\SurgeonAcronym;
use Core\Surgeon\Domain\ValueObjects\SurgeonPassword;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhone;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoneCode;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoto;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhotoUrl;
use Core\Surgeon\Domain\ValueObjects\SurgeonSecondLastName;

final class SurgeonEntity
{
    private $id;
    private $idNumber;
    private $idNumberType;
    private $firstName;
    private $lastName;
    private $acronym;
    private $secondLastName;
    private $isBlock;
    private $email;
    private $address;
    private $phoneCode;
    private $phone;
    private $photo;
    private $password;
    private $birthdate;
    private $photoUrl;

    public function __construct(
        SurgeonId               $id,
        SurgeonIdNumber         $idNumber,
        SurgeonIdNumberType   $idNumberType,
        SurgeonFirstName        $firstName,
        SurgeonLastName       $lastName,
        SurgeonAcronym          $acronym,
        SurgeonSecondLastName $secondLastName,
        SurgeonIsBlock          $isBlock,
        SurgeonEmail            $email,
        SurgeonPassword       $password = null,
        SurgeonAddress          $address,
        SurgeonPhoneCode      $phoneCode,
        SurgeonPhone          $phone,
        SurgeonBirthdate        $birthdate,
        SurgeonPhoto            $photo,
        SurgeonPhotoUrl         $photoUrl  = null
    )
    {
        $this->id = $id;
        $this->idNumber = $idNumber;
        $this->idNumberType = $idNumberType;
        $this->firstName = $firstName;
        $this->lastName = $lastName;
        $this->acronym = $acronym;
        $this->secondLastName = $secondLastName;
        $this->isBlock = $isBlock;
        $this->email = $email;
        $this->address = $address;
        $this->phoneCode = $phoneCode;
        $this->phone = $phone;
        $this->photo = $photo;
        $this->birthdate = $birthdate;
        $this->password = $password;
        $this->photoUrl = $photoUrl;

    }

    public function id(): SurgeonId
    {
        return $this->id;
    }

    public function idNumber(): SurgeonIdNumber
    {
        return $this->idNumber;
    }

    public function idNumberType(): SurgeonIdNumberType
    {
        return $this->idNumberType;
    }

    public function firstName(): SurgeonFirstName
    {
        return $this->firstName;
    }

    public function lastName(): SurgeonLastName
    {
        return $this->lastName;
    }

    public function acronym(): SurgeonAcronym
    {
        return $this->acronym;
    }

    public function secondLastName(): SurgeonSecondLastName
    {
        return $this->secondLastName;
    }

    public function isBlock(): SurgeonIsBlock
    {
        return $this->isBlock;
    }

    public function email(): SurgeonEmail
    {
        return $this->email;
    }

    public function address(): SurgeonAddress
    {
        return $this->address;
    }

    public function phoneCode(): SurgeonPhoneCode
    {
        return $this->phoneCode;
    }

    public function phone(): SurgeonPhone
    {
        return $this->phone;
    }

    public function photo(): SurgeonPhoto
    {
        return $this->photo;
    }

    public function photoUrl(): SurgeonPhotoUrl
    {
        return $this->photoUrl;
    }

    public function birthdate(): SurgeonBirthdate
    {
        return $this->birthdate;
    }

    public function password(): ?SurgeonPassword
    {
        return $this->password;
    }


}
