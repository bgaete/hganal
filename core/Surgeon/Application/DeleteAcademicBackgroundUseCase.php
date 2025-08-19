<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;

class DeleteAcademicBackgroundUseCase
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
        return $this->repository->deleteAcademicBackground($surgeonId);
    }

}
