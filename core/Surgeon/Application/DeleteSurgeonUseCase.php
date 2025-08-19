<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;

class DeleteSurgeonUseCase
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

    public function __invoke(int $surgeonId): bool
    {
        $id = new SurgeonId($surgeonId);

        return $this->repository->delete($id);

    }

}
