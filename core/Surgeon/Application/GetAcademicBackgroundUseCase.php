<?php
namespace Core\Surgeon\Application;

use Core\Surgeon\Domain\Entities\AcademicBackgroundEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;

class GetAcademicBackgroundUseCase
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

    public function __invoke(int $id): ?AcademicBackgroundEntity
    {
        return $this->repository->findAcademicBackground($id);

    }

}
