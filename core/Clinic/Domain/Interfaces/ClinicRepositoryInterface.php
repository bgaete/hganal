<?php


namespace Core\Clinic\Domain\Interfaces;

interface ClinicRepositoryInterface
{
    public function getClinics(): array;
}
