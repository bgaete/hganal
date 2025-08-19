<?php

namespace Core\Admin\Application;

use Core\Admin\Domain\Interfaces\AdminRepositoryInterface;
use Core\Admin\Domain\ValueObjects\AdminId;

class DeleteAdminUseCase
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

    public function __invoke(int $adminId): bool
    {
        $id = new AdminId($adminId);

        return $this->repository->delete($id);

    }

}
