<?php

namespace Core\PavilionBudget\Application\UseCases;

use Core\PavilionBudget\Domain\Entities\PatientEntity;
use Core\PavilionBudget\Domain\Interfaces\PavilionBudgetInterface;

final class FindPatientUseCase
{
    private $repository;

    public function __construct(PavilionBudgetInterface $pavilionBudgetRepository)
    {
        $this->repository = $pavilionBudgetRepository;
    }

    public function __invoke(string $id_number)//: ?PatientEntity
    {
      return $this->repository->findPatientByIdNumber($id_number);
    }
}
