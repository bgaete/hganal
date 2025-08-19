<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetAllSurgeonUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetAllSurgeonController
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param EloquentSurgeonRepository $repository
     */
    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        $getAllSurgeonUseCase = new GetAllSurgeonUseCase($this->repository);
        $surgeons = $getAllSurgeonUseCase->__invoke();

        $data = [];
        foreach ($surgeons as $surgeon) {
            $data[] = (object)[
                'id' => $surgeon->id()->value(),
                'id_number' => $surgeon->idNumber()->value(),
                'id_number_type' => $surgeon->idNumberType()->value(),
                'first_name' => $surgeon->firstName()->value(),
                'last_name' => $surgeon->lastName()->value(),
                'second_last_name' => $surgeon->secondLastName()->value(),
                'is_block' => $surgeon->isBlock()->value(),
                'email' => $surgeon->email()->value(),
            ];
        }

        return $data;
    }
}
