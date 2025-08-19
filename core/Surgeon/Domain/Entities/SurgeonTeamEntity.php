<?php


namespace Core\Surgeon\Domain\Entities;


use Core\Surgeon\Domain\ValueObjects\SurgeonAddress;
use Core\Surgeon\Domain\ValueObjects\SurgeonBirthdate;
use Core\Surgeon\Domain\ValueObjects\SurgeonEmail;
use Core\Surgeon\Domain\ValueObjects\SurgeonFirstName;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;
use Core\Surgeon\Domain\ValueObjects\SurgeonIdNumber;
use Core\Surgeon\Domain\ValueObjects\AssistantIdNumberType;
use Core\Surgeon\Domain\ValueObjects\SurgeonIsBlock;
use Core\Surgeon\Domain\ValueObjects\AssistantLastName;
use Core\Surgeon\Domain\ValueObjects\AssistantPassword;
use Core\Surgeon\Domain\ValueObjects\AssistantPhone;
use Core\Surgeon\Domain\ValueObjects\AssistantPhoneCode;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoto;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhotoUrl;
use Core\Surgeon\Domain\ValueObjects\AssistantSecondLastName;

final class SurgeonTeamEntity
{
    private $id;
    private $id_number;
    private $first_name;
    private $last_name;
    private $second_last_name;
    private $address;
    private $phone_code;
    private $phone;
    private $role;
    private $surgeon_id;

    public function __construct(
        $id,
        $id_number,
        $first_name,
        $last_name,
        $second_last_name,
        $address,
        $phone_code,
        $phone,
        $role,
        $surgeon_id
    )
    {
        $this->id = $id;
        $this->id_number = $id_number;
        $this->first_name = $first_name;
        $this->last_name = $last_name;
        $this->second_last_name = $second_last_name;
        $this->address = $address;
        $this->phone_code = $phone_code;
        $this->phone = $phone;
        $this->role = $role;
        $this->surgeon_id = $surgeon_id;
    }

    /**
     * @return mixed
     */
    public function id()
    {
        return $this->id;
    }

    /**
     * @return mixed
     */
    public function idNumber()
    {
        return $this->id_number;
    }

    /**
     * @return mixed
     */
    public function firstName()
    {
        return $this->first_name;
    }

    /**
     * @return mixed
     */
    public function lastName()
    {
        return $this->last_name;
    }

    /**
     * @return mixed
     */
    public function secondLastName()
    {
        return $this->second_last_name;
    }

    /**
     * @return mixed
     */
    public function address()
    {
        return $this->address;
    }

    /**
     * @return mixed
     */
    public function phoneCode()
    {
        return $this->phone_code;
    }

    /**
     * @return mixed
     */
    public function phone()
    {
        return $this->phone;
    }

    /**
     * @return mixed
     */
    public function role()
    {
        return $this->role;
    }

    /**
     * @return mixed
     */
    public function surgeonId()
    {
        return $this->surgeon_id;
    }


}
