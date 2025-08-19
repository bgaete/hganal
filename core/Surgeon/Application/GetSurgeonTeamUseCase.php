<?php
namespace Core\Surgeon\Application;

use Core\Surgeon\Domain\Entities\SurgeonTeamEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;

class GetSurgeonTeamUseCase
{
    private $repository;

    /**
     * GetSurgeonTeamUseCase constructor.
     * @param SurgeonRepositoryInterface $repository
     */
    public function __construct(SurgeonRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $id): ?SurgeonTeamEntity
    {
        return $this->repository->findSurgeonTeam($id);

    }

}
