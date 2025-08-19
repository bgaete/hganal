<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Entities\SurgeonEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;

class GetSurgeonUseCase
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

    public function __invoke(int $surgeonId): ?SurgeonEntity
    {
        $id = new SurgeonId($surgeonId);

        return $this->repository->find($id);

    }

}
