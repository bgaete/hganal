<?php

namespace Core\Admin\Infrastructure\Controllers;

use Core\Admin\Application\GetAdminUseCase;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;

class GetAdminController
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param EloquentAdminRepository $repository
     */
    public function __construct(EloquentAdminRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $adminId): object
    {
        $getAdminUseCase = new GetAdminUseCase($this->repository);
        $admin = $getAdminUseCase->__invoke($adminId);
        return (object)[
            'id' => $admin->id()->value(),
            'first_name' => $admin->firstName()->value(),
            'last_name' => $admin->lastName()->value(),
            'second_last_name' => $admin->secondLastName()->value(),
            'email' => $admin->email()->value(),
            'role' => $admin->role()->value()

        ];
    }
}
