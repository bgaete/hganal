<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Entities\AcademicBackgroundEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;


class UpdateAcademicBackgroundUseCase
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param SurgeonRepositoryInterface $repository
     */
    public function __construct(SurgeonRepositoryInterface $repository)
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

        $academicBackground = new AcademicBackgroundEntity(
            $id,
            $title,
            $institution,
            $start_date,
            $end_date,
            $attached,
            $surgeon_id
        );

        return $this->repository->updateAcademicBackground($academicBackground);

    }

}
