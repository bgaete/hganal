<?php

namespace Core\PavilionTable\Application;

use Core\pavilionTable\Domain\Interfaces\PavilionTableRepositoryInterface;

class GetPavilionTableWeekUseCase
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

    public function __invoke(string $dateInitial, string $dateEnd, int $clinicId): array
    {
        return $this->repository->getByPavilionWeek($dateInitial, $dateEnd, $clinicId);

    }
}
