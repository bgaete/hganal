<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\PavilionBudget\Application\DeleteScheduleBlockUseCase;
use Core\PavilionBudget\Application\DeleteSurgeonUseCase;
use Core\PavilionBudget\Infrastructure\Repositories\EloquentPavilionBudgetRepository;

class DeletePavilionBudgetController
{
    private $repository;

    /**
     * constructor.
     * @param EloquentPavilionBudgetRepository $repository
     */
    public function __construct(EloquentPavilionBudgetRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $pavilionBudgetId): bool
    {

        return $this->repository->deletePavilionBudget($pavilionBudgetId);
    }
}
