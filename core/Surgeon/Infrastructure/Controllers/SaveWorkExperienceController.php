<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\CreateSurgeonUseCase;
use Core\Surgeon\Application\SaveWorkExperienceUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Illuminate\Http\UploadedFile;

class SaveWorkExperienceController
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
                            string $job_title,
                            string $start_date,
                            ?string $end_date,
                            $attached,
                            string $surgeon_id
    ): bool
    {

        $createSurgeonUseCase = new SaveWorkExperienceUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $job_title,
            $start_date,
            $end_date,
            $attached,
            $surgeon_id,
        );
    }
}
