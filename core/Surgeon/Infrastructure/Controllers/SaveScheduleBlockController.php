<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\CreateSurgeonUseCase;
use Core\Surgeon\Application\SaveScheduleBlockUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Illuminate\Http\UploadedFile;

class SaveScheduleBlockController
{
    private $repository;


    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(
                            int $surgeon_id,
                            int $pavilion_id,
                            string $start_date,
                            string $end_date
    ): bool
    {

        $createSurgeonUseCase = new SaveScheduleBlockUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $surgeon_id,
            $pavilion_id,
            $start_date,
            $end_date,
        );
    }
}
