<?php


namespace Core\Surgeon\Domain\Entities;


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

final class AcademicBackgroundEntity
{
    private $id;
    private $title;
    private $institution;
    private $start_date;
    private $end_date;
    private $attached;
    private $surgeon_id;

    public function __construct(
        $id,
        $title,
        $institution,
        $start_date,
        $end_date,
        $attached,
        $surgeon_id
    )
    {
        $this->id = $id;
        $this->title = $title;
        $this->institution = $institution;
        $this->start_date = $start_date;
        $this->end_date = $end_date;
        $this->attached = $attached;
        $this->surgeon_id = $surgeon_id;
    }

    public function title()
    {
        return $this->title;
    }


    public function institution()
    {
        return $this->institution;
    }


    public function startDate()
    {
        return $this->start_date;
    }


    public function endDate()
    {
        return $this->end_date;
    }


    public function attached()
    {
        return $this->attached;
    }


    public function surgeonId()
    {
        return $this->surgeon_id;
    }

    public function id(): int
    {
        return $this->id;
    }

}
