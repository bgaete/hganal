<?php

namespace Core\Assistant\Application;

use Core\Assistant\Domain\Interfaces\AssistantRepositoryInterface;
use Core\Assistant\Domain\ValueObjects\AssistantId;

class DeleteAssistantUseCase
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

    public function __invoke(int $assistantId): bool
    {
        $id = new AssistantId($assistantId);

        return $this->repository->delete($id);

    }

}
