<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Entities\ScheduleBlockEntity;
use Core\Surgeon\Domain\Entities\WorkExperienceEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;


class SaveWorkExperienceUseCase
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

    public function __invoke(string $job_title,
                             string $start_date,
                             ?string $end_date,
                                    $attached,
                             string $surgeon_id
    ): bool
    {

        $workExperience = new WorkExperienceEntity(
            1,
            $job_title,
            $start_date,
            $end_date,
            $attached,
            $surgeon_id
        );

        return $this->repository->saveWorkExperience($workExperience);

    }

}
