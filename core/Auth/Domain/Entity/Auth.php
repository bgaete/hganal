<?php


namespace Core\Auth\Domain\Entity;

class Auth
{
    public $id;
    public $id_number;
    public $first_name;
    public $last_name;
    public $email;
    public $token;
    public $userType;
    public $isBlock;
    public $listSurgeon;
    public $is_staff_anesthetist;

    /**
     * AuthAdmin constructor.
     * @param $id
     * @param $first_name
     * @param $id_number
     * @param $last_name
     * @param $email
     * @param $token
     * @param $userType
     * @param $isBlock
     * @param $is_staff_anesthetist
     */
    public function __construct($id,$id_number, $first_name, $last_name, $email, $token, $userType,  $isBlock, $is_staff_anesthetist = null, $listSurgeon = [])
    {
        $this->id = $id;
        $this->id_number = $id_number;
        $this->first_name = $first_name;
        $this->last_name = $last_name;
        $this->email = $email;
        $this->token = $token;
        $this->userType = $userType;
        $this->isBlock = $isBlock;
        $this->listSurgeon = $listSurgeon;
        $this->is_staff_anesthetist = $is_staff_anesthetist;
    }


}
