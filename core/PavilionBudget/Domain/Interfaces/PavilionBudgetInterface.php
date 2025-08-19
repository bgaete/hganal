<?php

namespace Core\PavilionBudget\Domain\Interfaces;

use Core\PavilionBudget\Domain\Entities\PatientEntity;

interface PavilionBudgetInterface
{
    public function findPatientByIdNumber(string $id_number): ?PatientEntity;

    public function findSurgeonTeamBySurgeonId(int $id_number):array;


}
