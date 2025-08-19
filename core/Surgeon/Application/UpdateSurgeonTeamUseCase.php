<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Entities\SurgeonTeamEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;


class UpdateSurgeonTeamUseCase
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param SurgeonRepositoryInterface $repository
     */
    public function __construct(SurgeonRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(
        $id,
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

        $academicBackground = new SurgeonTeamEntity(
            $id,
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

        return $this->repository->updateSurgeonTeam($academicBackground);

    }

}
