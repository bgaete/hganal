<?php

namespace Core\Admin\Application;

use Core\Admin\Domain\Entities\AdminEntity;
use Core\Admin\Domain\Interfaces\AdminRepositoryInterface;
use Core\Admin\Domain\ValueObjects\AdminId;

class GetAdminUseCase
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

    public function __invoke(int $AdminId): ?AdminEntity
    {
        $id = new AdminId($AdminId);

        return $this->repository->find($id);

    }

}
