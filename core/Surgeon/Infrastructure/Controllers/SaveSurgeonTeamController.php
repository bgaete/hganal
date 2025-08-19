<?php


namespace Core\Surgeon\Infrastructure\Controllers;
use Core\Surgeon\Application\SaveSurgeonTeamUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class SaveSurgeonTeamController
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

    public function __invoke(
        $id_number,
        $first_name,
        $last_name,
        $second_last_name,
        $address,
        $phone_code,
        $phone,
        $role,
        $surgeon_id
    ): bool
    {

        $createSurgeonUseCase = new SaveSurgeonTeamUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $id_number,
            $first_name,
            $last_name,
            $second_last_name,
            $address,
            $phone_code,
            $phone,
            $role,
            $surgeon_id
        );
    }
}
