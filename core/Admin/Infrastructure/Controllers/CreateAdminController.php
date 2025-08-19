<?php

namespace Core\Admin\Infrastructure\Controllers;

use Core\Admin\Application\CreateAdminUseCase;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;

class CreateAdminController
{
    private $repository;

    /**
     * GetasminUseCase constructor.
     * @param EloquentAdminRepository $repository
     */
    public function __construct(EloquentAdminRepository $repository)

    {
        $this->repository = $repository;
    }

    public function __invoke(
                             string $firstName,
                             string $lastName,
                             string $secondLastName,
                             string $email,
                             string $role,
                             string $password
    ): array
    {

        $createAdminUseCase = new CreateAdminUseCase($this->repository);
        return $createAdminUseCase->__invoke(
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $role,
            $password
        );
    }
}
