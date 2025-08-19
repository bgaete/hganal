<?php


namespace Core\Surgeon\Infrastructure\Controllers;
use Core\Surgeon\Application\DeleteWorkExperienceUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class DeleteWorkExperienceController
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param EloquentSurgeonRepository $repository
     */
    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $surgeonId): bool
    {
        $deleteWorkExperienceUseCase = new DeleteWorkExperienceUseCase($this->repository);
        return $deleteWorkExperienceUseCase->__invoke($surgeonId);
    }
}
