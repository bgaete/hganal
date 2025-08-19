<?php

namespace Core\Admin\Domain\Entities;

use Core\Admin\Domain\ValueObjects\AdminId;
use Core\Admin\Domain\ValueObjects\AdminEmail;
use Core\Admin\Domain\ValueObjects\AdminIdNumber;
use Core\Admin\Domain\ValueObjects\AdminIdNumberType;
use Core\Admin\Domain\ValueObjects\AdminFirstName;
use Core\Admin\Domain\ValueObjects\AdminRole;
use Core\Admin\Domain\ValueObjects\AdminSecondLastName;
use Core\Admin\Domain\ValueObjects\AdminPassword;
use Core\Admin\Domain\ValueObjects\AdminPhone;
use Core\Admin\Domain\ValueObjects\AdminPhoneCode;
use Core\Admin\Domain\ValueObjects\AdminLastName;

class AdminEntity
{
    private $id;
    private $firstName;
    private $lastName;
    private $secondLastName;
    private $email;
    private $role;
    private $password;

    public function __construct(
        AdminId $id,
        AdminFirstName $firstName,
        AdminLastName $lastName,
        AdminSecondLastName $secondLastName,
        AdminEmail $email,
        AdminRole $role,
        AdminPassword $password = null
    ){
        $this->id = $id;
        $this->firstName = $firstName;
        $this->lastName = $lastName;
        $this->secondLastName = $secondLastName;
        $this->email = $email;
        $this->role = $role;
        $this->password = $password;

    }

    public function id(): AdminId
    {
        return $this->id;
    }

    public function firstName(): AdminFirstName
    {
        return $this->firstName;
    }

    public function lastName(): AdminLastName
    {
        return $this->lastName;
    }

    public function secondLastName(): AdminSecondLastName
    {
        return $this->secondLastName;
    }

    public function email(): AdminEmail
    {
        return $this->email;
    }

    public function role(): ?AdminRole
    {
        return $this->role;
    }

    public function password(): ?AdminPassword
    {
        return $this->password;
    }
}

