<?php

namespace Core\pavilionTable\Application;

use Core\PavilionTable\Domain\Interfaces\PavilionTableRepositoryInterface;

class getPavilionTableMonthUseCase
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

    public function __invoke(string $month, int $clinic_id): array
    {
        return $this->repository->getByPavilionMonth($month, $clinic_id);

    }
}
