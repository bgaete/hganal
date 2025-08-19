<?php

namespace Core\Surgeon\Application;

use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;

class GetScheduleBlockUseCase
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param SurgeonRepositoryInterface $repository
     */
    public function __construct(SurgeonRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $surgeonId, int $pavilion_id): array
    {

        return $this->repository->getScheduleBlock($surgeonId, $pavilion_id);

    }
}
