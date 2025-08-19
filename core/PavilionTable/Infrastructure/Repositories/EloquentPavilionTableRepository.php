<?php

namespace Core\pavilionTable\Infrastructure\Repositories;
use App\Models\PavilionReservation as EloquentPavilionReservationTableModel;
use Carbon\Carbon;
use Core\PavilionTable\Domain\Entities\PavilionTableDayDate;
use Core\PavilionTable\Domain\Entities\PavilionTableMonth;
use Core\PavilionTable\Domain\Interfaces\PavilionTableRepositoryInterface;
use Core\PavilionTable\Domain\Entities\PavilionTable;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableAdditionalSurgeonTeams;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableEndDateTimeReservation;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableProcedureName;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableStartDateTimeReservation;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableDate;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableDay;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableReservation;
use Core\PavilionTable\Domain\ValueObjects\PavilionTablePavilionName;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableId;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableSurgeon;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableSurgeonTeams;
use Illuminate\Support\Facades\Log;

class EloquentPavilionTableRepository implements PavilionTableRepositoryInterface
{
    private $eloquentPavilionReservationTableModel;


    public function __construct()
    {
        $this->eloquentPavilionReservationTableModel = new EloquentPavilionReservationTableModel;
    }

    public function getByPavilionWeek(string $dateInitial, string $dateEnd, int $clinicId): array
    {
        $eloquentPavilionTables = $this->eloquentPavilionReservationTableModel->with('pavilion.clinic', 'surgeon', 'procedures')
            ->where('reservation_status', 'ACCEPTED')
            ->whereBetween('start_date', [new Carbon($dateInitial), new Carbon($dateEnd)])
            ->whereHas('pavilion.clinic', function ($query) use ($clinicId) {
                $query->where('id', $clinicId);
            })
            ->orderBy('start_date', 'asc')
            ->orderBy('pavilion_id', 'asc')
            ->get();
    
        $pavilionReservations = [];
    
        foreach ($eloquentPavilionTables as $pavilionReservation) {
    
            $pavilionTableProceduresName = implode(' + ', array_column($pavilionReservation->procedures->toArray(), 'name'));
    
            $startDate = new Carbon($pavilionReservation->start_date);
            $endDate = new Carbon($pavilionReservation->end_date);
    
            // Creación de objetos PavilionTable
            $pavilionReservations[] = new PavilionTable(
                new PavilionTableId($pavilionReservation->id),
                new PavilionTableSurgeon($pavilionReservation->surgeon),
                new PavilionTableProcedureName($pavilionTableProceduresName),
                new PavilionTablePavilionName($pavilionReservation->pavilion ? $pavilionReservation->pavilion->code : 'sin pabellón asignado'),
                new PavilionTableDay($startDate->locale('es')->isoFormat('dddd')),
                new PavilionTableDate($startDate->format('d-m-Y')),
                new PavilionTableReservation([]),
                new PavilionTableStartDateTimeReservation($startDate->format('H:i')),
                new PavilionTableEndDateTimeReservation($endDate->format('H:i')),
                new PavilionTableSurgeonTeams($pavilionReservation->surgeon_team),
                new PavilionTableAdditionalSurgeonTeams($pavilionReservation->additional_surgeon_team)
            );
        }
    
        return $pavilionReservations;
    }
    

    public function getByPavilionDay(string $date, int $clinicId): array
    {
        $date = Carbon::parse($date)->format('Y-m-d');
        $eloquentPavilionTables = $this->eloquentPavilionReservationTableModel->with('pavilion.clinic', 'surgeon', 'patient')
            ->whereIn('reservation_status', ['ACCEPTED', 'PATIENT_RECEIVED', 'SURGERY_PERFORMED'])
            ->whereDate('start_date', '=', $date)
            ->whereHas('pavilion.clinic', function ($query) use ($clinicId) {
                $query->where('id', $clinicId);
            })
            ->orderBy('pavilion_id', 'asc')
            ->orderBy('start_date', 'asc')
            ->get();

        $pavilionReservations = [];
    
        foreach ($eloquentPavilionTables as $pavilionReservation) {
            $pavilionTableProceduresName = '';
            foreach ($pavilionReservation->procedures as $key=>$procedure){
                $pavilionTableProceduresName .= $procedure['name'];
                if($key !== count($pavilionReservation->procedures) - 1){
                    $pavilionTableProceduresName .= ' + ';
                }
            }
            Log::info($pavilionReservation);

            $PavilionTableDatetimeReservation = Carbon::parse($pavilionReservation->start_date)->format('d-m-Y');
            $PavilionTableDayReservation = Carbon::parse($pavilionReservation->start_date)->locale('es')->isoformat('dddd');
            $PavilionTableStartDatetimeReservation = Carbon::parse($pavilionReservation->start_date)->format('H:i');
            $PavilionTableEndDatetimeReservation = Carbon::parse($pavilionReservation->end_date)->format('H:i');
            $PavilionTableStartDatetimeReservationRequest = $pavilionReservation->start_date_request ? Carbon::parse($pavilionReservation->start_date_request)->format('H:i') : '';
            $PavilionTableEndDatetimeReservationRequest = $pavilionReservation->end_date_request ? Carbon::parse($pavilionReservation->end_date_request)->format('H:i') : '';

            $_pavilionReservation =  new PavilionTableDayDate(
                new PavilionTableId($pavilionReservation->id),
                new PavilionTableSurgeon($pavilionReservation->surgeon),
                $pavilionReservation->patient,
                new PavilionTableProcedureName($pavilionTableProceduresName),
                new PavilionTablePavilionName($pavilionReservation->pavilion ? $pavilionReservation->pavilion->code : 'sin pabellon asignado'),
                new PavilionTableDay($PavilionTableDayReservation),
                new PavilionTableDate($PavilionTableDatetimeReservation),
                new PavilionTableReservation([]),
                new PavilionTableStartDateTimeReservation($PavilionTableStartDatetimeReservation),
                new PavilionTableEndDateTimeReservation($PavilionTableEndDatetimeReservation),
                new PavilionTableStartDateTimeReservation($PavilionTableStartDatetimeReservationRequest),
                new PavilionTableEndDateTimeReservation($PavilionTableEndDatetimeReservationRequest),
                new PavilionTableSurgeonTeams($pavilionReservation->surgeon_team),
                new PavilionTableAdditionalSurgeonTeams($pavilionReservation->additional_surgeon_team),
                $pavilionReservation->is_hospitalized ? 'HOSP' : 'AMB',
                // $pavilionReservation->other_allergies,
                $pavilionReservation->latex_allergy ? 'SI' : 'NO',
                $pavilionReservation->other_observations,

            );

            $pavilionReservations[] = $_pavilionReservation;

        }
    
        return $pavilionReservations ?? [];
    }
    

    public function getByPavilionMonth(string $monthYear, int $clinicId): array
    {
        [$month, $year] = explode('-', $monthYear);
    
        $eloquentPavilionTables = $this->eloquentPavilionReservationTableModel
            ->with('pavilion.clinic', 'surgeon')
            ->where('reservation_status', 'ACCEPTED')
            ->whereMonth('start_date', intval($month))
            ->whereYear('start_date', intval($year))
            ->whereHas('pavilion.clinic', function ($query) use ($clinicId) {
                $query->where('id', $clinicId);
            })
            ->orderBy('start_date', 'asc')
            ->orderBy('pavilion_id', 'asc')
            ->get();

        $groupedByDate = $eloquentPavilionTables->groupBy(function ($item) {
            return Carbon::parse($item->start_date)->format('d-m-Y');
        });
    
        $pavilionReservations = [];
    
        foreach ($groupedByDate as $date => $items) {
            $day = Carbon::createFromFormat('d-m-Y', $date)->day;
    
            $pavilions = $items->map(function ($item) {
                return [
                    'reservation_id' => $item->id,
                    'pavilion' => $item->pavilion,
                    'surgeon' => $item->surgeon,
                ];
            })->toArray();
    
            $pavilionReservations[] = new PavilionTableMonth($day, $date, $pavilions);
        }
    
        return $pavilionReservations;
    }
    

}
