<?php


namespace Core\SurgicalTable\Infrastructure\Repositories;


use App\Models\PavilionReservation as EloquentPavilionReservationTableModel;
use Carbon\Carbon;
use Core\SurgicalTable\Domain\Entities\SurgicalTable;
use Core\SurgicalTable\Domain\Interfaces\SurgicalTableRepositoryInterface;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableAnesthetistName;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableId;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTablePatientName;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTablePavilion;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableProceduresName;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableSurgeonName;

class EloquentSurgicalTableRepository implements SurgicalTableRepositoryInterface
{
    private $eloquentPavilionReservationTableModel;

    public function __construct()
    {
        $this->eloquentPavilionReservationTableModel = new EloquentPavilionReservationTableModel;
    }

    public function getByDate(SurgicalTableStartDatetimeReservation $date): array
    {
        $eloquentSurgicalTables = $this->eloquentPavilionReservationTableModel->with(['pavilion', 'patient', 'surgeon'])
            ->where('reservation_status', 'ACCEPTED')
            ->whereDate('start_date', Carbon::parse($date->value()))
            ->orderBy('pavilion_id', 'asc')
            ->orderBy('start_date', 'asc')
            ->get();

        $pavilionReservations = [];

        foreach ($eloquentSurgicalTables as $pavilionReservation) {
            $surgicalTableId = $pavilionReservation->id;
            $surgicalTablePatientName = $pavilionReservation->patient->first_name . ' ' . $pavilionReservation->patient->last_name;

            $surgicalTableProceduresName = '';

            foreach ($pavilionReservation->procedures as $key => $procedure) {

                $surgicalTableProceduresName .= $procedure['name'];

                if ($key !== count($pavilionReservation->procedures) - 1) {
                    $surgicalTableProceduresName .= ' + ';
                }

            }

            $surgicalTableSurgeonName = $pavilionReservation->surgeon->first_name . ' ' . $pavilionReservation->surgeon->last_name;

            $surgicalTableAnesthetistName = 'Anestesista Staff';

            if (!$pavilionReservation->require_anesthetist_staff && $pavilionReservation->suregeon_team) {
                $surgicalTableAnesthetistName = '';

                foreach ($pavilionReservation->suregeon_team as $key => $surgeonTeam) {
                    if ($surgeonTeam['role'] == 'Anestesista') {
                        $surgicalTableProceduresName .= $surgeonTeam['first_name'] . ' ' . $surgeonTeam['last_name'];

                        if ($key !== count($pavilionReservation->suregeon_team) - 1) {
                            $surgicalTableProceduresName .= ' + ';
                        }
                    }
                }
            }

            $surgicalTableStartDatetimeReservation = Carbon::parse($pavilionReservation->start_date)->format('H:i');
            $pavilionReservations[] = new SurgicalTable(
                new SurgicalTableId($surgicalTableId),
                new SurgicalTablePatientName($surgicalTablePatientName),
                new SurgicalTableProceduresName($surgicalTableProceduresName),
                new SurgicalTableSurgeonName($surgicalTableSurgeonName),
                new SurgicalTableAnesthetistName($surgicalTableAnesthetistName),
                new SurgicalTablePavilion($pavilionReservation->pavilion ? $pavilionReservation->pavilion->code : 'sin pabellón asignado'),
                new SurgicalTableStartDatetimeReservation($surgicalTableStartDatetimeReservation),
            );
        }

        return $pavilionReservations;
    }

}
