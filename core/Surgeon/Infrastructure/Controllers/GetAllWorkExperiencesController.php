<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetAllWorkExperiencesUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetAllWorkExperiencesController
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
        $getAllWorkExperienceUseCase = new GetAllWorkExperiencesUseCase($this->repository);
        $workExperiences = $getAllWorkExperienceUseCase->__invoke($surgeonId);
        $data = [];
        foreach ($workExperiences as $workExperience) {
            array_push($data, (object)[
                'id' => $workExperience->id(),
                'job_title' => $workExperience->jobTitle(),
                'start_date' => $workExperience->startDate(),
                'end_date' => $workExperience->endDate(),
                'attached' => $workExperience->attached(),
                'surgeon_id' => $workExperience->surgeonId(),
            ]);
        }
        return $data;
    }
}
