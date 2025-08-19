<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\GetAcademicBackgroundUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class GetAcademicBackgroundController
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
        $getAcademicBackgroundUseCase = new GetAcademicBackgroundUseCase($this->repository);
        $academicBackground = $getAcademicBackgroundUseCase->__invoke($id);
        return (object)[
            'id' => $academicBackground->id(),
            'title' => $academicBackground->title(),
            'institution' => $academicBackground->institution(),
            'start_date' => $academicBackground->startDate(),
            'end_date' => $academicBackground->endDate(),
            'attached' => $academicBackground->attached(),
            'surgeon_id' => $academicBackground->surgeonId(),
        ];
    }
}
