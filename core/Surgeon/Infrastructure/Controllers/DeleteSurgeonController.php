<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\DeleteScheduleBlockUseCase;
use Core\Surgeon\Application\DeleteSurgeonUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class DeleteSurgeonController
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
        $deleteSurgeonUseCase = new DeleteSurgeonUseCase($this->repository);
        return $deleteSurgeonUseCase->__invoke($surgeonId);
    }
}
