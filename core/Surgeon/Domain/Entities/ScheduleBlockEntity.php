<?php


namespace Core\Surgeon\Domain\Entities;


use Carbon\Carbon;
use Core\Surgeon\Domain\ValueObjects\SurgeonAddress;
use Core\Surgeon\Domain\ValueObjects\SurgeonBirthdate;
use Core\Surgeon\Domain\ValueObjects\SurgeonEmail;
use Core\Surgeon\Domain\ValueObjects\SurgeonFirstName;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;
use Core\Surgeon\Domain\ValueObjects\SurgeonIdNumber;
use Core\Surgeon\Domain\ValueObjects\AssistantIdNumberType;
use Core\Surgeon\Domain\ValueObjects\SurgeonIsBlock;
use Core\Surgeon\Domain\ValueObjects\AssistantLastName;
use Core\Surgeon\Domain\ValueObjects\AssistantPassword;
use Core\Surgeon\Domain\ValueObjects\AssistantPhone;
use Core\Surgeon\Domain\ValueObjects\AssistantPhoneCode;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoto;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhotoUrl;
use Core\Surgeon\Domain\ValueObjects\AssistantSecondLastName;

final class ScheduleBlockEntity
{
    private $id;
    private $surgeon_id;
    private $pavilion_id;
    private $start_date;
    private $end_date;

    public function __construct(
        $id,
        $surgeon_id,
        $pavilion_id,
        $start_date,
        $end_date
    )
    {
        $this->id = $id;
        $this->surgeon_id = $surgeon_id;
        $this->pavilion_id = $pavilion_id;
        $this->start_date = $start_date;
        $this->end_date = $end_date;
    }

    public function surgeonId()
    {
        return $this->surgeon_id;
    }


    public function pavilionId()
    {
        return $this->pavilion_id;
    }


    public function startDate()
    {
        return $this->start_date;
    }


    public function endDate()
    {
        return $this->end_date;
    }

    public function id(): int
    {
        return $this->id;
    }

    public function getStartTime(): string
    {
        return Carbon::parse($this->start_date)->format('H:i:s');
    }

    public function getEndTime(): string
    {
        return Carbon::parse($this->end_date)->format('H:i:s');
    }

    public function getDayOfWeek(): int
    {
        return Carbon::parse($this->start_date)->dayOfWeek;
    }

}
