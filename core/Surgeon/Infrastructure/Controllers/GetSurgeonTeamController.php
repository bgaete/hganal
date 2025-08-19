<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetSurgeonTeamUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetSurgeonTeamController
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

    public function __invoke(int $id): object
    {
        $getSurgeonTeamUseCase = new GetSurgeonTeamUseCase($this->repository);
        $surgeonTeam = $getSurgeonTeamUseCase->__invoke($id);
        return (object)[
            'id' => $surgeonTeam->id(),
            'id_number' => $surgeonTeam->idNumber(),
            'first_name' => $surgeonTeam->firstName(),
            'last_name' => $surgeonTeam->lastName(),
            'second_last_name' => $surgeonTeam->secondLastName(),
            'address' => $surgeonTeam->address(),
            'phone_code' => $surgeonTeam->phoneCode(),
            'phone' => $surgeonTeam->phone(),
            'role' => $surgeonTeam->role(),
            'surgeon_id' => $surgeonTeam->surgeonId(),
        ];
    }
}
