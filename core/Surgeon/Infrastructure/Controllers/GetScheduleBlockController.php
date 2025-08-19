<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetScheduleBlockUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetScheduleBlockController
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

    public function __invoke(int $surgeonId, int $pavilion_id): array
    {
        $getScheduleBlockUseCase = new GetScheduleBlockUseCase($this->repository);
        return $getScheduleBlockUseCase->__invoke($surgeonId, $pavilion_id);

    }
}
