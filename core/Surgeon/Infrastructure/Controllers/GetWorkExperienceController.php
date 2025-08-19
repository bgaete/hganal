<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetWorkExperienceUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetWorkExperienceController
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
        $getWorkExperienceUseCase = new GetWorkExperienceUseCase($this->repository);
        $workExperience = $getWorkExperienceUseCase->__invoke($id);
        return (object)[
            'id' => $workExperience->id(),
            'job_title' => $workExperience->jobTitle(),
            'start_date' => $workExperience->startDate(),
            'end_date' => $workExperience->endDate(),
            'attached' => $workExperience->attached(),
            'surgeon_id' => $workExperience->surgeonId(),
        ];
    }
}
