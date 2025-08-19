<?php

namespace Core\PavilionBudget\Infrastructure\Controllers;

use Core\PavilionBudget\Domain\Entities\PavilionBudgetEntity;
use Core\PavilionBudget\Infrastructure\Repositories\EloquentPavilionBudgetRepository;
use Illuminate\Support\Facades\Log;

class GetPavilionBudgetController
{
    private $repository;

    public function __construct(EloquentPavilionBudgetRepository $pavilionBudgetRepository)
    {
        $this->repository = $pavilionBudgetRepository;
    }

    public function getPavilionBudgetAccepted():array
    {
        $pavilion_budget = $this->repository->getPavilionBudgetAccepted();
        return $pavilion_budget;
    }

    public function getPavilionBudgetAll():array
    {
        $pavilion_budget = $this->repository->getPavilionBudgetAll();
        return $pavilion_budget;
    }
}
