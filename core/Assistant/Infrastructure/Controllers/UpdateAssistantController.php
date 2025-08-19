<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\UpdateAssistantUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class UpdateAssistantController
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

    public function __invoke(int $id,
                             string $idNumber,
                             string $idNumberType,
                             string $firstName,
                             string $lastName,
                             string $secondLastName,
                             string $email,
                             string $phone_code,
                             string $phone,
                             string $password = null
    ): bool
    {
        $updateAssistantUseCase = new UpdateAssistantUseCase($this->repository);
        return $updateAssistantUseCase->__invoke(
            $id,
            $idNumber,
            $idNumberType,
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $phone_code,
            $phone,
            $password
        );
    }
}
