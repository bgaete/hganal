<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\CreateSurgeonUseCase;
use Core\Surgeon\Application\SaveWorkExperienceUseCase;
use Core\Surgeon\Application\UpdateWorkExperienceUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Illuminate\Http\UploadedFile;

class UpdateWorkExperienceController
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
                            string $job_title,
                             string $start_date,
                             ?string $end_date,
                             $attached,
                             string $surgeon_id
    ): bool
    {

        $createSurgeonUseCase = new UpdateWorkExperienceUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $id,
            $job_title,
            $start_date,
            $end_date,
            $attached,
            $surgeon_id,
        );
    }
}
