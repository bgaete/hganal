<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\CreateSurgeonUseCase;
use Core\Surgeon\Application\SaveScheduleBlockUseCase;
use Core\Surgeon\Application\UpdateSurgeonTeamUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Illuminate\Http\UploadedFile;

class UpdateSurgeonTeamController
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
        $id,
        $id_number,
        $first_name,
        $last_name,
        $second_last_name,
        $address,
        $phone_code,
        $phone,
        $role,
        $surgeon_id
    ): bool
    {

        $createSurgeonUseCase = new UpdateSurgeonTeamUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $id,
            $id_number,
            $first_name,
            $last_name,
            $second_last_name,
            $address,
            $phone_code,
            $phone,
            $role,
            $surgeon_id
        );
    }
}
