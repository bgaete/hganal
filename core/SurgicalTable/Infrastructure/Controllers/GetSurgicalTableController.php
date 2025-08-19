<?php


namespace Core\SurgicalTable\Infrastructure\Controllers;


use Core\SurgicalTable\Application\GetSurgicalTableUseCase;
use Core\SurgicalTable\Infrastructure\Repositories\EloquentSurgicalTableRepository;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;

class GetSurgicalTableController
{
    private $repository;

    /**
     * GetSurgicalTableUseCase constructor.
     * @param EloquentSurgicalTableRepository $repository
     */
    public function __construct(EloquentSurgicalTableRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(string $date): array
    {
        $getAllSurgicalTableUseCase = new GetSurgicaltableUseCase($this->repository);
        $surgicalTables = $getAllSurgicalTableUseCase->__invoke(new SurgicalTableStartDatetimeReservation($date));

        $data = [];
        foreach ($surgicalTables as $surgicalTable) {
            $data[] = (object)[
                'id' => $surgicalTable->getId(),
                'patient_name' => $surgicalTable->getPatientName()->value(),
                'procedures' => $surgicalTable->getProceduresName()->value(),
                'surgeon_name' => $surgicalTable->getSurgeonName()->value(),
                'anesthetist_name' => $surgicalTable->getAnesthetistName()->value(),
                'pavilion_code' => $surgicalTable->getPavilion()->value(),
                'start_hour' => $surgicalTable->getStarDatetimeReservation()->value(),
            ];
        }

        return $data;
    }
}
