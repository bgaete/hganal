<?php

namespace Core\Assistant\Application;

use Core\Assistant\Domain\Entities\AssistantEntity;
use Core\Assistant\Domain\Interfaces\AssistantRepositoryInterface;
use Core\Assistant\Domain\ValueObjects\AssistantId;

class GetSurgeonAssistantUseCase
{
    private $repository;

    /**
     * GetassistantUseCase constructor.
     * @param AssistantRepositoryInterface $repository
     */
    public function __construct(AssistantRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $assistantId): ?array
    {
        $id = new AssistantId($assistantId);
        return $this->repository->surgeons($id);

    }

}
