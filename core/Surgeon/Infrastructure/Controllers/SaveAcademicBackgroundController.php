<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\SaveAcademicBackgroundUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class SaveAcademicBackgroundController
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
                            string $title,
                            string $institution,
                            string $start_date,
                            ?string $end_date,
                            $attached,
                            string $surgeon_id
    ): bool
    {

        $createSurgeonUseCase = new SaveAcademicBackgroundUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $title,
            $institution,
            $start_date,
            $end_date,
            $attached,
            $surgeon_id,
        );
    }
}
