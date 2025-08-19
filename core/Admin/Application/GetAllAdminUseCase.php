<?php

namespace Core\Admin\Application;


use Core\Admin\Domain\Interfaces\AdminRepositoryInterface;

class GetAllAdminUseCase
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

    public function __invoke(): array
    {
        return $this->repository->all();
    }
}
