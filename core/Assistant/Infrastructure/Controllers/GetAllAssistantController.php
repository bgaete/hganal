<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\GetAllAssistantUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class GetAllAssistantController
{
    private $repository;

    /**
     * GetassistantUseCase constructor.
     * @param EloquentAssistantRepository $repository
     */
    public function __construct(EloquentAssistantRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        $getAllAssistantUseCase = new GetAllAssistantUseCase($this->repository);
        $assistants = $getAllAssistantUseCase->__invoke();

        $data = [];
        foreach ($assistants as $assistant) {

            $data[] = (object)[
                'id' => $assistant->id()->value(),
                'id_number' => $assistant->idNumber()->value(),
                'id_number_type' => $assistant->idNumberType()->value(),
                'first_name' => $assistant->firstName()->value(),
                'last_name' => $assistant->lastName()->value(),
                'second_last_name' => $assistant->secondLastName()->value(),
                'phone_code' => $assistant->phoneCode()->value(),
                'phone'=> $assistant->phone()->value(),
                'email' => $assistant->email()->value(),
                'surgeons' => $assistant->surgeons()->value(),
            ];
        }

        return $data;
    }
}
