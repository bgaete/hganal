<?php


namespace Core\Clinic\Application;


use Core\Clinic\Domain\Interfaces\ClinicRepositoryInterface;
use Core\Clinic\Domain\ValueObjects\ClinicStartDatetimeReservation;


class GetClinicUseCase
{
    private $repository;

    /**
     * GetClinicUseCase constructor.
     * @param ClinicRepositoryInterface $repository
     */
    public function __construct(ClinicRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        return $this->repository->getClinics();
    }

}
