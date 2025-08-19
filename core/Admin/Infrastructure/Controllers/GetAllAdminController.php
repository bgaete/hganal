<?php

namespace Core\Admin\Infrastructure\Controllers;

use Core\Admin\Application\GetAllAdminUseCase;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;

class GetAllAdminController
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

    public function __invoke(): array
    {
        $getAllAdminUseCase = new GetAllAdminUseCase($this->repository);
        $admins = $getAllAdminUseCase->__invoke();

        $data = [];
        foreach ($admins as $admin) {
            $data[] = (object)[
                'id' => $admin->id()->value(),
                'first_name' => $admin->firstName()->value(),
                'last_name' => $admin->lastName()->value(),
                'second_last_name' => $admin->secondLastName()->value(),
                'email' => $admin->email()->value(),
                'role' => $admin->role()->value()
            ];
        }

        return $data;
    }
}
