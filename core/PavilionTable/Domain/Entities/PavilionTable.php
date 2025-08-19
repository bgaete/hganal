<?php

namespace Core\pavilionTable\Domain\Entities;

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

class PavilionTable
{
    private $id;
    private $surgeon;
    private $procedureName;
    private $pavilionName;
    private $day;
    private $date;
    private $reservation;
    private $startDateTimeReservation;
    private $endDateTimeReservation;
    private $surgeonTeams;
    private $additionalSurgeonTeams;


    public function __construct(
        PavilionTableId $id=null,
        PavilionTableSurgeon $surgeon,
        PavilionTableProcedureName $procedureName,
        PavilionTablePavilionName $pavilionName,
        PavilionTableDay $day,
        PavilionTableDate $date,
        PavilionTableReservation $reservation,
        PavilionTableStartDateTimeReservation $startDateTimeReservation,
        PavilionTableEndDateTimeReservation $endDateTimeReservation,
        PavilionTableSurgeonTeams $surgeonTeams,
        PavilionTableAdditionalSurgeonTeams $additionalSurgeonTeams
    )
    {
        $this->id=$id;
        $this->surgeon=$surgeon;
        $this->procedureName=$procedureName;
        $this->pavilionName=$pavilionName;
        $this->day= $day;
        $this->date= $date;
        $this->reservation=$reservation;
        $this->startDateTimeReservation=$startDateTimeReservation;
        $this->endDateTimeReservation=$endDateTimeReservation;
        $this->surgeonTeams=$surgeonTeams;
        $this->additionalSurgeonTeams=$additionalSurgeonTeams;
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
    public function getStarDatetimeReservation(): PavilionTableStartDateTimeReservation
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
