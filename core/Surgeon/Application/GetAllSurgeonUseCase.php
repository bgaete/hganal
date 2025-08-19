<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;

class GetAllSurgeonUseCase
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param SurgeonRepositoryInterface $repository
     */
    public function __construct(SurgeonRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        return $this->repository->all();
    }

}
