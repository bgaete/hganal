<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\DeleteAssistantUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class DeleteAssistantController
{
    private $repository;

    /**
     * GetAssistantUseCase constructor.
     * @param EloquentAssistantRepository $repository
     */
    public function __construct(EloquentAssistantRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $assistantId): bool
    {
        $deleteAssistantUseCase = new DeleteAssistantUseCase($this->repository);
        return $deleteAssistantUseCase->__invoke($assistantId);
    }
}
