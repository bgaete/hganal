<?php

namespace Core\pavilionTable\Domain\Interfaces;

interface PavilionTableRepositoryInterface
{
    public function getByPavilionMonth(string $month, int $clinic_id): array;

    public function getByPavilionWeek(string $dateInitial, string $dateEnd, int $clinic_id): array;
}