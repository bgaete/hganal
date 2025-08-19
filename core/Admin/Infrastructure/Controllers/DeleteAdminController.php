<?php

namespace Core\Admin\Infrastructure\Controllers;

use Core\Admin\Application\DeleteAdminUseCase;
use Core\Admin\Infrastructure\Repositories\EloquentAdminRepository;

class DeleteAdminController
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

    public function __invoke(int $adminId): bool
    {
        $deleteAdminUseCase = new DeleteAdminUseCase($this->repository);
        return $deleteAdminUseCase->__invoke($adminId);
    }
}
