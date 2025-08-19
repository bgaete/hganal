<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\PavilionBudget\Application\CancelPavilionBudgetUseCase;
use Core\PavilionBudget\Infrastructure\Repositories\EloquentPavilionBudgetRepository;

class CancelPavilionBudgetController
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

        return $this->repository->cancelPavilionBudget($pavilionBudgetId);
    }
}
