<?php


namespace Core\Auth\Domain\Entity;

class AuthAdmin
{
    public $id;
    public $firstName;
    public $lastName;
    public $email;
    public $token;
    public $userType;
    public $isBlock;
    public $listSurgeon;
    public $is_staff_anesthetist;
    public $roles;
    public $permissions;

    /**
     * AuthAdmin constructor.
     * @param $id
     * @param $firstName
     * @param $lastName
     * @param $email
     * @param $token
     * @param $userType
     * @param $roles
     * @param $permissions
     * @param $isBlock
     * @param $is_staff_anesthetist
     */
    public function __construct($id, $firstName, $lastName, $email, $token, $userType, $roles, $permissions, $isBlock, $is_staff_anesthetist = null, $listSurgeon = [])
    {
        $this->id = $id;
        $this->firstName = $firstName;
        $this->lastName = $lastName;
        $this->email = $email;
        $this->token = $token;
        $this->userType = $userType;
        $this->isBlock = $isBlock;
        $this->listSurgeon = $listSurgeon;
        $this->is_staff_anesthetist = $is_staff_anesthetist;
        $this->roles = $roles;
        $this->permissions = $permissions;
    }


}
