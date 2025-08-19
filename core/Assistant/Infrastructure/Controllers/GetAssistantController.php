<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\GetAssistantUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class GetAssistantController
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

    public function __invoke(int $assistantId): object
    {
        $getAssistantUseCase = new GetAssistantUseCase($this->repository);
        $assistant = $getAssistantUseCase->__invoke($assistantId);
        return (object)[
            'id' => $assistant->id()->value(),
            'id_number' => $assistant->idNumber()->value(),
            'id_number_type' => $assistant->idNumberType()->value(),
            'first_name' => $assistant->firstName()->value(),
            'last_name' => $assistant->lastName()->value(),
            'second_last_name' => $assistant->secondLastName()->value(),
            'email' => $assistant->email()->value(),
            'surgeons' => null,
            'phone_code' => $assistant->phoneCode()->value(),
            'phone' => $assistant->phone()->value()
        ];
    }
}
