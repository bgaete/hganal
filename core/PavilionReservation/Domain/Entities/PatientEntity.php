<?php

namespace Core\PavilionReservation\Domain\Entities;

class PatientEntity
{
    public $id;
    public $id_number;
    public $id_number_type;
    public $first_name;
    public $last_name;
    public $second_last_name;
    public $email;
    public $address;
    public $phone_code;
    public $phone;
    public $contact_name;
    public $contact_phone_code;
    public $contact_phone;
    public $birthdate;
    public $age;
    public $allergies;


    public function __construct(
                                $id,
                                $id_number,
                                $id_number_type,
                                $first_name,
                                $last_name,
                                $second_last_name,
                                $email,
                                $address,
                                $phone_code,
                                $phone,
                                $contact_name,
                                $contact_phone_code,
                                $contact_phone,
                                $birthdate,
                                $age,
                                $allergies
                                )
    {
        $this->id = $id;
        $this->id_number=$id_number;
        $this->id_number_type=$id_number_type;
        $this->first_name=$first_name;
        $this->last_name= $last_name;
        $this->second_last_name=$second_last_name;
        $this->email= $email;
        $this->address = $address;
        $this->phone_code=$phone_code;
        $this->phone=$phone;
        $this->contact_name = $contact_name;
        $this->contact_phone_code=$contact_phone_code;
        $this->contact_phone=$contact_phone;
        $this->birthdate=$birthdate;
        $this->age = $age;
        $this->allergies = $allergies;

    }
}
