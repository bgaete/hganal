<?php


namespace Core\Surgeon\Infrastructure\Controllers;
use Core\Surgeon\Application\DeleteAcademicBackgroundUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class DeleteAcademicBackgroundController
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
        $deleteAcademicBackgroundUseCase = new DeleteAcademicBackgroundUseCase($this->repository);
        return $deleteAcademicBackgroundUseCase->__invoke($surgeonId);
    }
}
