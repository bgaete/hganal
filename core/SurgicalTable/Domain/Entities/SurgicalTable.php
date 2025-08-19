<?php


namespace Core\SurgicalTable\Domain\Entities;


use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableAnesthetistName;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableId;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTablePatientName;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTablePavilion;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableProceduresName;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;
use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableSurgeonName;

final class SurgicalTable
{
    private $id;
    private $patientName;
    private $proceduresName;
    private $surgeonName;
    private $anesthetistName;
    private $pavilion;
    private $starDatetimeReservation;

    public function __construct(
        SurgicalTableId $id = null,
        SurgicalTablePatientName  $patientName,
        SurgicalTableProceduresName $proceduresName,
        SurgicalTableSurgeonName $surgeonName,
        SurgicalTableAnesthetistName $anesthetistName,
        SurgicalTablePavilion $pavilion,
        SurgicalTableStartDatetimeReservation $starDatetimeReservation
    )
    {
        $this->id = $id;
        $this->patientName = $patientName;
        $this->proceduresName = $proceduresName;
        $this->surgeonName = $surgeonName;
        $this->anesthetistName = $anesthetistName;
        $this->pavilion = $pavilion;
        $this->starDatetimeReservation = $starDatetimeReservation;
    }

    /**
     * @return mixed
     */
    public function getId()
    {
        return $this->id;
    }

    /**
     * @return SurgicalTablePatientName
     */
    public function getPatientName(): SurgicalTablePatientName
    {
        return $this->patientName;
    }

    /**
     * @return SurgicalTableProceduresName
     */
    public function getProceduresName(): SurgicalTableProceduresName
    {
        return $this->proceduresName;
    }

    /**
     * @return SurgicalTableSurgeonName
     */
    public function getSurgeonName(): SurgicalTableSurgeonName
    {
        return $this->surgeonName;
    }

    /**
     * @return SurgicalTableAnesthetistName
     */
    public function getAnesthetistName(): SurgicalTableAnesthetistName
    {
        return $this->anesthetistName;
    }

    /**
     * @return SurgicalTablePavilion
     */
    public function getPavilion(): SurgicalTablePavilion
    {
        return $this->pavilion;
    }

    /**
     * @return SurgicalTableStartDatetimeReservation
     */
    public function getStarDatetimeReservation(): SurgicalTableStartDatetimeReservation
    {
        return $this->starDatetimeReservation;
    }



}
