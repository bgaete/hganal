<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetAllSurgeonTeamsUseCase;
use Core\Surgeon\Application\GetScheduleBlockUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetAllSurgeonTeamsController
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

    public function __invoke(int $surgeonId): array
    {
        $deleteSurgeonUseCase = new GetAllSurgeonTeamsUseCase($this->repository);
        $surgeonTeams = $deleteSurgeonUseCase->__invoke($surgeonId);
        $data = [];
        foreach ($surgeonTeams as $surgeonTeam) {
            array_push($data, (object)[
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
            ]);
        }
        return $data;
    }
}
