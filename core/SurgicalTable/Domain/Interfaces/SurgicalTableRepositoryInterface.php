<?php


namespace Core\SurgicalTable\Domain\Interfaces;


use Core\SurgicalTable\Domain\ValueObjects\SurgicalTableStartDatetimeReservation;

interface SurgicalTableRepositoryInterface
{
    public function getByDate(SurgicalTableStartDatetimeReservation $date): array;
}
