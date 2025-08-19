<?php
namespace Core\Surgeon\Application;

use Core\Surgeon\Domain\Entities\ScheduleBlockEntity;
use Core\Surgeon\Domain\Entities\WorkExperienceEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;

class GetWorkExperienceUseCase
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

    public function __invoke(int $id): WorkExperienceEntity
    {
        return $this->repository->findWorkExperience($id);

    }

}
