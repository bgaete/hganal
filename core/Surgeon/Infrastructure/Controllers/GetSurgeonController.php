<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetAcademicBackgroundUseCase;
use Core\Surgeon\Application\GetSurgeonUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetSurgeonController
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

    public function __invoke(int $surgeonId): object
    {
        $getSurgeonUseCase = new GetSurgeonUseCase($this->repository);
        $surgeon = $getSurgeonUseCase->__invoke($surgeonId);
        return (object)[
            'id' => $surgeon->id()->value(),
            'id_number' => $surgeon->idNumber()->value(),
            'id_number_type' => $surgeon->idNumberType()->value(),
            'first_name' => $surgeon->firstName()->value(),
            'last_name' => $surgeon->lastName()->value(),
            'second_last_name' => $surgeon->secondLastName()->value(),
            'is_block' => $surgeon->isBlock()->value(),
            'email' => $surgeon->email()->value(),
            'address' => $surgeon->address()->value(),
            'phone_code' => $surgeon->phoneCode()->value(),
            'phone' => $surgeon->phone()->value(),
            'photo' => $surgeon->photoUrl()->value(),
            'birthdate' => $surgeon->birthdate()->value()
        ];
    }
}
