<?php

namespace Core\Assistant\Infrastructure\Controllers;

use Core\Assistant\Application\GetAssistantUseCase;
use Core\Assistant\Application\GetSurgeonAssistantUseCase;
use Core\Assistant\Infrastructure\Repositories\EloquentAssistantRepository;

class GetSurgeonAssistantController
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

    public function __invoke(int $assistantId): array
    {
        $getSurgeonAssistantUseCase = new GetSurgeonAssistantUseCase($this->repository);
        $surgeons = $getSurgeonAssistantUseCase->__invoke($assistantId);

        $data = [];
        foreach ($surgeons as $surgeon) {
            $_data = [
                'id' => $surgeon->id()->value(),
                'id_number' => $surgeon->idNumber()->value(),
                'id_number_type' => $surgeon->idNumberType()->value(),
                'first_name' => $surgeon->firstName()->value(),
                'last_name' => $surgeon->lastName()->value(),
                'second_last_name' => $surgeon->secondLastName()->value(),
                'is_block' => $surgeon->isBlock()->value(),
                'email' => $surgeon->email()->value(),
                'photo' => $surgeon->photoUrl()->value(),
                'phone' => $surgeon->phone()->value(),
                'phone_code' => $surgeon->phoneCode()->value(),
                'address' => $surgeon->address()->value(),
                'birthdate' => $surgeon->birthdate()->value(),
            ];
            array_push($data, $_data);
        }

        return $data;
    }
}
