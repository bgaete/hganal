<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetAllAcademicBackgroundsUseCase;
use Core\Surgeon\Application\GetScheduleBlockUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetAllAcademicBackgroundsController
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
        $deleteSurgeonUseCase = new GetAllAcademicBackgroundsUseCase($this->repository);
        $academicBackgrounds = $deleteSurgeonUseCase->__invoke($surgeonId);
        $data = [];
        foreach ($academicBackgrounds as $academicBackground) {
            array_push($data, (object)[
                'id' => $academicBackground->id(),
                'title' => $academicBackground->title(),
                'institution' => $academicBackground->institution(),
                'start_date' => $academicBackground->startDate(),
                'end_date' => $academicBackground->endDate(),
                'attached' => $academicBackground->attached(),
                'surgeon_id' => $academicBackground->surgeonId(),
            ]);
        }
        return $data;
    }
}
