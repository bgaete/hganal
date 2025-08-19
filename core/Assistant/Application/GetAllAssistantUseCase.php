<?php

namespace Core\Assistant\Application;


use Core\Assistant\Domain\Interfaces\AssistantRepositoryInterface;

class GetAllAssistantUseCase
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

    public function __invoke(): array
    {
        return $this->repository->all();
    }
}
