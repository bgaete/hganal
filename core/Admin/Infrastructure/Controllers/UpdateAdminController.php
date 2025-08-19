<?php

namespace Core\Admin\Infrastructure\Controllers;

use Core\Admin\Application\UpdateAdminUseCase;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;

class UpdateAdminController
{
    private $repository;

    /**
     * GetAdminUseCase constructor.
     * @param EloquentAdminRepository $repository
     */
    public function __construct(EloquentAdminRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $id,
                             string $firstName,
                             string $lastName,
                             string $secondLastName,
                             string $email,
                             string $role,
                             string $password = null
    ): bool
    {
        $updateAdminUseCase = new UpdateAdminUseCase($this->repository);
        return $updateAdminUseCase->__invoke(
            $id,
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $role,
            $password
        );
    }
}
