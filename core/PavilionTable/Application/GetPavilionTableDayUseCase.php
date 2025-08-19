<?php

namespace Core\PavilionTable\Application;

use Core\pavilionTable\Domain\Interfaces\PavilionTableRepositoryInterface;

class GetPavilionTableDayUseCase
{
    private $repository;

    /**
     * GetPavilionTableUseCase constructor.
     * @param PavilionTableRepositoryInterface $repository
     */
    public function __construct(PavilionTableRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(string $date, int $clinicId): array
    {
        return $this->repository->getByPavilionDay($date, $clinicId);

    }
}
