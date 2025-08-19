<?php


namespace Core\Surgeon\Infrastructure\Controllers;
use Core\Surgeon\Application\DeleteScheduleBlockUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class DeleteScheduleBlockController
{
    private $repository;

    /**
     * DeleteScheduleBlockController constructor.
     * @param EloquentSurgeonRepository $repository
     */
    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $id): bool
    {
        $deleteAcademicBackgroundUseCase = new DeleteScheduleBlockUseCase($this->repository);
        return $deleteAcademicBackgroundUseCase->__invoke($id);
    }
}
