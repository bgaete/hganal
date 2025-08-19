<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\CreateSurgeonUseCase;
use Core\Surgeon\Application\SaveScheduleBlockUseCase;
use Core\Surgeon\Application\UpdateAcademicBackgroundUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Illuminate\Http\UploadedFile;

class UpdateAcademicBackgroundController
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
                            int $id,
                            string $title,
                             string $institution,
                             string $start_date,
                             ?string $end_date,
                             $attached,
                             string $surgeon_id
    ): bool
    {

        $createSurgeonUseCase = new UpdateAcademicBackgroundUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $id,
            $title,
            $institution,
            $start_date,
            $end_date,
            $attached,
            $surgeon_id,
        );
    }
}
