<?php

namespace Core\PavilionTable\Infrastructure\Controllers;

use Core\PavilionTable\Application\GetPavilionTableDayUseCase;
use Core\PavilionTable\Application\GetPavilionTableMonthUseCase;
use Core\PavilionTable\Application\GetPavilionTableWeekUseCase;
use Core\PavilionTable\Infrastructure\Repositories\EloquentPavilionTableRepository;

class GetPavilionTableController
{
    private $repository;

    /**
     * Constructor del controlador
     * @param EloquentPavilionTableRepository $repository
     */
    public function __construct(EloquentPavilionTableRepository $repository)
    {
        $this->repository = $repository;
    }

    /**
     * Obtiene las reservas del mes filtradas por clínica
     * 
     * @param string $month Mes y año en formato "MM-YYYY"
     * @param int $clinicId ID de la clínica
     * @return array
     */
    public function getByPavilionMonth(string $month, int $clinicId): array
    {
        $getPavilionTableMonthUseCase = new GetPavilionTableMonthUseCase($this->repository);
        return $getPavilionTableMonthUseCase->__invoke($month, $clinicId);
    }

    /**
     * Obtiene las reservas de una semana específica filtradas por clínica
     * 
     * @param string $dateInitial Fecha inicial en formato "YYYY-MM-DD"
     * @param string $dateEnd Fecha final en formato "YYYY-MM-DD"
     * @param int $clinicId ID de la clínica
     * @return array
     */
    public function getPavilionWeek(string $dateInitial, string $dateEnd, int $clinicId): array
    {
        $getPavilionTableWeekUseCase = new GetPavilionTableWeekUseCase($this->repository);
        $pavilionTables = $getPavilionTableWeekUseCase->__invoke($dateInitial, $dateEnd, $clinicId);

        return array_map(function ($pavilionTable) {
            return (object)[
                'id' => $pavilionTable->getId(),
                'surgeon' => $pavilionTable->getSurgeon()->value(),
                'procedure_name' => $pavilionTable->getProceduresName()->value(),
                'pavilion_name' => $pavilionTable->getPavilion()->value(),
                'day' => $pavilionTable->getDay()->value(),
                'date' => $pavilionTable->getDate()->value(),
                'start_hour' => $pavilionTable->getStartDatetimeReservation()->value(),
                'end_hour' => $pavilionTable->getEndDatetimeReservation()->value(),
                'surgeonTeams' => $pavilionTable->getSurgeonTeams()->value(),
                'additionalSurgeonTeams' => $pavilionTable->getAdditionalSurgeonTeams()->value(),
            ];
        }, $pavilionTables);
    }

    /**
     * Obtiene las reservas de un día específico filtradas por clínica
     * 
     * @param string $date Fecha en formato "YYYY-MM-DD"
     * @param int $clinicId ID de la clínica
     * @return array
     */
    public function getPavilionDay(string $date, int $clinicId): array
    {
        $getPavilionTableDayUseCase = new GetPavilionTableDayUseCase($this->repository);
        $pavilionTables = $getPavilionTableDayUseCase->__invoke($date, $clinicId);

        return array_map(function ($pavilionTable) {
            return (object)[
                'id' => $pavilionTable->getId(),
                'surgeon' => $pavilionTable->getSurgeon()->value(),
                'procedure_name' => $pavilionTable->getProceduresName()->value(),
                'pavilion_name' => $pavilionTable->getPavilion()->value(),
                'day' => $pavilionTable->getDay()->value(),
                'date' => $pavilionTable->getDate()->value(),
                'start_hour' => $pavilionTable->getStartDatetimeReservation()->value(),
                'end_hour' => $pavilionTable->getEndDatetimeReservation()->value(),
                'start_hour_request' => $pavilionTable->getStartDatetimeReservationRequest()->value(),
                'end_hour_request' => $pavilionTable->getEndDatetimeReservationRequest()->value(),
                'surgeonTeams' => $pavilionTable->getSurgeonTeams()->value(),
                'additionalSurgeonTeams' => $pavilionTable->getAdditionalSurgeonTeams()->value(),
                'patient' => $pavilionTable->getPatient(),
                'destine' => $pavilionTable->getDestine(),
                'allergies' => $pavilionTable->getAllergies(),
                'observations' => $pavilionTable->getOther(),
            ];
        }, $pavilionTables);
    }
}
