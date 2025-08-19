<?php


namespace Core\PavilionBudget\Infrastructure\Controllers;


use Core\PavilionBudget\Infrastructure\Repositories\EloquentPavilionBudgetRepository;

class GetPavilionNotAvailableController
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

    public function __invoke(string $date, int $pavilionId): array
    {

        return $this->repository->getAllPavilionNotAvailable($date, $pavilionId);
    }
}
