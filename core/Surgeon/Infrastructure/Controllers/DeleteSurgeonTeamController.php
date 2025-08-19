<?php


namespace Core\Surgeon\Infrastructure\Controllers;
use Core\Surgeon\Application\DeleteSurgeonTeamUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class DeleteSurgeonTeamController
{
    private $repository;

    /**
     * DeleteSurgeonTeamController constructor.
     * @param EloquentSurgeonRepository $repository
     */
    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $id): bool
    {
        $deleteSurgeonTeamUseCase = new DeleteSurgeonTeamUseCase($this->repository);
        return $deleteSurgeonTeamUseCase->__invoke($id);
    }
}
