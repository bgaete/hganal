<?php


namespace Core\Auth\Domain\Repository;


use Core\Auth\Domain\Entity\AuthAdmin;

interface IAuth
{
    public function login(string $email, string $password, string $userType);

    public function logout(string $token, string $userType): bool;

    public function findByToken(string $token, string $userType);
}
