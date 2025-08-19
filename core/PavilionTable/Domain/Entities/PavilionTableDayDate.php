<?php

namespace Core\PavilionTable\Domain\Entities;

use Core\PavilionTable\Domain\ValueObjects\PavilionTableAdditionalSurgeonTeams;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableDate;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableReservation;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableDay;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableEndDateTimeReservation;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableId;
use Core\PavilionTable\Domain\ValueObjects\PavilionTablePavilionName;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableProcedureName;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableStartDateTimeReservation;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableSurgeon;
use Core\PavilionTable\Domain\ValueObjects\PavilionTableSurgeonTeams;

class PavilionTableDayDate
{
    private $id;
    private $surgeon;
    private $patient;
    private $procedureName;
    private $pavilionName;
    private $day;
    private $date;
    private $reservation;
    private $startDateTimeReservation;
    private $endDateTimeReservation;
    private $surgeonTeams;
    private $additionalSurgeonTeams;
    public $startDateTimeReservationRequest;
    public $endDateTimeReservationRequest;
    public $destine;
    public $allergies;
    public $other;

    public function __construct(
        PavilionTableId $id=null,
        PavilionTableSurgeon $surgeon,
        $patient,
        PavilionTableProcedureName $procedureName,
        PavilionTablePavilionName $pavilionName,
        PavilionTableDay $day,
        PavilionTableDate $date,
        PavilionTableReservation $reservation,
        PavilionTableStartDateTimeReservation $startDateTimeReservation,
        PavilionTableEndDateTimeReservation $endDateTimeReservation,
        PavilionTableStartDateTimeReservation $startDateTimeReservationRequest,
        PavilionTableEndDateTimeReservation $endDateTimeReservationRequest,
        PavilionTableSurgeonTeams $surgeonTeams,
        PavilionTableAdditionalSurgeonTeams $additionalSurgeonTeams,
        $destine,
        $allergies,
        $other
    )
    {
        $this->id=$id;
        $this->surgeon=$surgeon;
        $this->patient=$patient;
        $this->procedureName=$procedureName;
        $this->pavilionName=$pavilionName;
        $this->day= $day;
        $this->date= $date;
        $this->reservation=$reservation;
        $this->startDateTimeReservation=$startDateTimeReservation;
        $this->endDateTimeReservation=$endDateTimeReservation;
        $this->startDateTimeReservationRequest=$startDateTimeReservationRequest;
        $this->endDateTimeReservationRequest=$endDateTimeReservationRequest;
        $this->surgeonTeams=$surgeonTeams;
        $this->additionalSurgeonTeams=$additionalSurgeonTeams;
        $this->destine=$destine;
        $this->allergies=$allergies;
        $this->other=$other;
    }

    /**
     * @return mixed
     */
    public function getId()
    {
        return $this->id;
    }

    /**
     * @return PavilionTableProcedureName
     */
    public function getProceduresName(): PavilionTableProcedureName
    {
        return $this->procedureName;
    }

    /**
     * @return PavilionTableSurgeon
     */
    public function getSurgeon(): PavilionTableSurgeon
    {
        return $this->surgeon;
    }


    public function getPatient()
    {
        return $this->patient;
    }


    /**
     * @return PavilionTablePavilionName
     */
    public function getPavilion(): PavilionTablePavilionName
    {
        return $this->pavilionName;
    }

    /**
     * @return PavilionTableDate
     */
    public function getDate(): PavilionTableDate
    {
        return $this->date;
    }

    /**
     * @return mixed
     */
    public function getDestine()
    {
        return $this->destine;
    }

    /**
     * @return mixed
     */
    public function getAllergies()
    {
        return $this->allergies;
    }

    /**
     * @return mixed
     */
    public function getOther()
    {
        return $this->other;
    }

    /**
     * @return PavilionTableReservation
     */
    public function getReservation(): PavilionTableReservation
    {
        return $this->reservation;
    }

    /**
     * @return PavilionTableDay
     */
    public function getDay(): PavilionTableDay
    {
        return $this->day;
    }

    /**
     * @return PavilionTableStartDateTimeReservation
     */
    public function getStartDatetimeReservation(): PavilionTableStartDateTimeReservation
    {
        return $this->startDateTimeReservation;
    }

    /**
     * @return PavilionTableEndDatetimeReservation
     */
    public function getEndDatetimeReservation(): PavilionTableEndDatetimeReservation
    {
        return $this->endDateTimeReservation;
    }

    /**
     * @return PavilionTableStartDateTimeReservation
     */
    public function getStartDatetimeReservationRequest(): PavilionTableStartDateTimeReservation
    {
        return $this->startDateTimeReservationRequest;
    }

    /**
     * @return PavilionTableEndDatetimeReservation
     */
    public function getEndDatetimeReservationRequest(): PavilionTableEndDatetimeReservation
    {
        return $this->endDateTimeReservationRequest;
    }

    /**
     * @return PavilionTableSurgeonTeams
     */
    public function getSurgeonTeams(): PavilionTableSurgeonTeams
    {
        return $this->surgeonTeams;
    }

    /**
     * @return PavilionTableAdditionalSurgeonTeams
     */
    public function getAdditionalSurgeonTeams(): PavilionTableAdditionalSurgeonTeams
    {
        return $this->additionalSurgeonTeams;
    }

    

}
