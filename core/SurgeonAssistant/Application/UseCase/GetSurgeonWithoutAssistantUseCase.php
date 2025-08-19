<?php

namespace Core\SurgeonAssistant\Application\UseCase;

use Core\SurgeonAssistant\Domain\Interfaces\SurgeonAssistantRepositoryInterface;

class GetSurgeonWithoutAssistantUseCase
{
    private $repository;

    /**
     * SurgeonAssistantRepositoryInterface constructor.
     * @param SurgeonAssistantRepositoryInterface $repository
     */
    public function __construct(SurgeonAssistantRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        return $this->repository->getSurgeonWithoutAssistant();
    }
}
