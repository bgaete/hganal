<?php

namespace Core\SurgeonAssistant\Infrastructure\Controllers;

use Core\SurgeonAssistant\Application\UseCase\GetSurgeonWithoutAssistantUseCase;
use Core\SurgeonAssistant\Infrastructure\Repositories\EloquentSurgeonAssistantRepository;

class GetSurgeonWithoutAssistantController
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param EloquentSurgeonAssistantRepository $repository
     */
    public function __construct(EloquentSurgeonAssistantRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        $getSurgeonWithoutAssistantUseCase = new GetSurgeonWithoutAssistantUseCase($this->repository);
        $surgeons = $getSurgeonWithoutAssistantUseCase->__invoke();

        return $surgeons;
    }
}
