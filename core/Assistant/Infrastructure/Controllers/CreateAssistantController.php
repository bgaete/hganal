<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\CreateAssistantUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class CreateAssistantController
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param EloquentAssistantRepository $repository
     */
    public function __construct(EloquentAssistantRepository $repository)

    {
        $this->repository = $repository;
    }

    public function __invoke(string $idNumber,
                             string $idNumberType,
                             string $firstName,
                             string $lastName,
                             string $secondLastName,
                             string $email,
                             string $password,
                             string $phone_code,
                             string $phone
    ): array
    {

        $createSurgeonUseCase = new CreateAssistantUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $idNumber,
            $idNumberType,
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $password,
            $phone_code,
            $phone
        );
    }
}
