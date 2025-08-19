<?php

namespace Core\Admin\Application;

use App\Packages\Hydra\Actions\Auth\HydraPasswordRegister;
use Core\Admin\Domain\Entities\AdminEntity;
use Core\Admin\Domain\Interfaces\AdminRepositoryInterface;
use Core\Admin\Domain\ValueObjects\AdminEmail;
use Core\Admin\Domain\ValueObjects\AdminFirstName;
use Core\Admin\Domain\ValueObjects\AdminId;
use Core\Admin\Domain\ValueObjects\AdminRole;
use Core\Shared\Logic\Validations;
use Core\Admin\Domain\ValueObjects\AdminLastName;
use Core\Admin\Domain\ValueObjects\AdminPassword;
use Core\Admin\Domain\ValueObjects\AdminSecondLastName;

class CreateAdminUseCase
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
                             string $adminFirstName,
                             string $adminLastName,
                             string $adminSecondLastName,
                             string $adminEmail,
                             string $adminRole,
                             string $adminPassword
    ): array
    {
        $firstName = new AdminFirstName($adminFirstName);
        $lastName = new AdminLastName($adminLastName);
        $secondLastName = new AdminSecondLastName($adminSecondLastName);
        $email = new AdminEmail($adminEmail);
        $role = new AdminRole($adminRole);
        $password = new AdminPassword($adminPassword);

        $admin = new AdminEntity(
            new AdminId(1),
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $role,
            $password
        );

        $validation = new Validations();
        $validationEmail = $validation->validationEmail($adminEmail);

        if($validationEmail){
            return ['status' => false,
                'message'=>'Correo ya se encuentra registrado.'];
        }

        $hydraRecoveryPassword = new HydraPasswordRegister($firstName->value(), $lastName->value(), $email->value(), $password->value());
        $hydraRecoveryPassword->execute();
        return ['status' => $this->repository->save($admin),
            'message'=>'Administrador creado exitosamente.'];

    }

}
