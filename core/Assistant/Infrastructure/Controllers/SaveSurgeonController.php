<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\SaveAssistantSurgeonUseCase;
use Core\Assistant\Application\SaveSurgeonUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class SaveSurgeonController
{
    private $repository;


    public function __construct(EloquentAssistantRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(
        $assistant_id,
        $surgeon_ids
    ): bool
    {

        $createSurgeonUseCase = new SaveSurgeonUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $assistant_id, $surgeon_ids
        );
    }

}
