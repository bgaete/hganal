<?php


namespace Core\SurgicalTable\Application;


use Core\SurgicalTable\Domain\Interfaces\SurgicalTableRepositoryInterface;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;


class GetSurgicalTableUseCase
{
    private $repository;

    /**
     * GetSurgicalTableUseCase constructor.
     * @param SurgicalTableRepositoryInterface $repository
     */
    public function __construct(SurgicalTableRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(SurgicalTableStartDatetimeReservation $date): array
    {
        return $this->repository->getByDate($date);

    }

}
