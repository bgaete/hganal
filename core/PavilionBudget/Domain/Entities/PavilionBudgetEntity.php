<?php

namespace Core\PavilionBudget\Domain\Entities;

class PavilionBudgetEntity
{
    public $id;
    public $request_date;
    public $start_date;
    public $end_date;
    public $is_hospitalized;
    public $is_block;
    public $hospitalized_days;
    public $room_type;
    public $require_anesthetist_staff;
    public $latex_allergy;
    public $surgical_instruments;
    public $special_clinical_supplies_equipment;
    public $other_observations;
    public $other_allergies;
    public $price;
    public $procedures;
    public $surgeon_team;
    public $surgeon_data;
    public $additional_surgeon_team;
    public $budget_status;
    public $budget_status_message;
    public $surgeon;
    public $pavilion;
    public $patient;

    /**
     * @param $id
     * @param $request_date
     * @param $start_date
     * @param $surgeon
     * @param $pavilion
     * @param $patient
     * @param $procedures
     * @param $is_hospitalized
     * @param $require_anesthetist_staff
     */
    public function __construct(
     $id,
     $request_date,
     $start_date,
     $end_date,
     $is_hospitalized,
     $is_block,
     $hospitalized_days,
     $room_type,
     $require_anesthetist_staff,
     $latex_allergy,
     $surgical_instruments,
     $special_clinical_supplies_equipment,
     $other_observations,
     $other_allergies,
     $price,
     $procedures,
     $surgeon_team,
     $surgeon_data,
     $additional_surgeon_team,
     $budget_status,
     $budget_status_message,
     $surgeon,
     $pavilion,
     $patient
    )
    {
        $this->id = $id;
        $this->request_date = $request_date;
        $this->start_date = $start_date;
        $this->end_date= $end_date;
        $this->is_hospitalized =$is_hospitalized;
        $this->is_block =$is_block;
        $this->hospitalized_days= $hospitalized_days;
        $this->room_type= $room_type;
        $this->require_anesthetist_staff =$require_anesthetist_staff;
        $this->latex_allergy= $latex_allergy;
        $this->surgical_instruments= $surgical_instruments;
        $this->special_clinical_supplies_equipment= $special_clinical_supplies_equipment;
        $this->other_observations= $other_observations;
        $this->other_allergies =$other_allergies;
        $this->price =$price;
        $this->procedures =$procedures;
        $this->surgeon_team=$surgeon_team;
        $this->surgeon_data= $surgeon_data;
        $this->additional_surgeon_team= $additional_surgeon_team;
        $this->budget_status= $budget_status;
        $this->budget_status_message =$budget_status_message;
        $this->surgeon= $surgeon;
        $this->pavilion =$pavilion;
        $this->patient= $patient;
    }


}
