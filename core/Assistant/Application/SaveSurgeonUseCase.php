<?php

namespace Core\Assistant\Application;

use Core\Assistant\Domain\Entities\AssistantSurgeonEntity;
use Core\Assistant\Domain\Interfaces\AssistantRepositoryInterface;

class SaveSurgeonUseCase
{
    private $repository;

    /**
     * GetAssistantUseCase constructor.
     * @param AssistantRepositoryInterface $repository
     */
    public function __construct(AssistantRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke($assistant_id, $surgeon_ids

    ): bool
    {
        return $this->repository->saveSurgeon($assistant_id, $surgeon_ids);
    }

}
