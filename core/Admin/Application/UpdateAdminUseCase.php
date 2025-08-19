<?php

namespace Core\Admin\Application;

use Core\Admin\Domain\Entities\AdminEntity;
use Core\Admin\Domain\Interfaces\AdminRepositoryInterface;
use Core\Admin\Domain\ValueObjects\AdminEmail;
use Core\Admin\Domain\ValueObjects\AdminFirstName;
use Core\Admin\Domain\ValueObjects\AdminId;
use Core\Admin\Domain\ValueObjects\AdminIdNumber;
use Core\Admin\Domain\ValueObjects\AdminIdNumberType;
use Core\Admin\Domain\ValueObjects\AdminLastName;
use Core\Admin\Domain\ValueObjects\AdminPassword;
use Core\Admin\Domain\ValueObjects\AdminPhone;
use Core\Admin\Domain\ValueObjects\AdminPhoneCode;
use Core\Admin\Domain\ValueObjects\AdminRole;
use Core\Admin\Domain\ValueObjects\AdminSecondLastName;

class UpdateAdminUseCase
{
    private $repository;

    /**
     * GetAdminUseCase constructor.
     * @param AdminRepositoryInterface $repository
     */
    public function __construct(AdminRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(
        int $adminId,
        string $adminFirstName,
        string $adminLastName,
        string $adminSecondLastName,
        string $adminEmail,
        string $adminRole,
        string $adminPassword = null
    ): bool
    {
        $adminId = new AdminId($adminId);
        $firstName = new AdminFirstName($adminFirstName);
        $lastName = new AdminLastName($adminLastName);
        $secondLastName = new AdminSecondLastName($adminSecondLastName);
        $email = new AdminEmail($adminEmail);
        $role = new AdminRole($adminRole);
        $password = $adminPassword ? new AdminPassword($adminPassword) : $adminPassword;

        $admin = new AdminEntity(
            $adminId,
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $role,
            $password
        );
        return $this->repository->update($adminId, $admin);

    }

}
