<?php

namespace App\Packages\Hydra\Actions\PatientPreInscription;

use App\Packages\Hydra\Hydra;

class HydraPatientPreInscription extends Hydra
{
    private $patient;
    private $url;
    private $date_operation;

    public function __construct($patient, $url, $date_operation)
    {
        $this->patient = $patient;
        $this->url = $url;
        $this->date_operation = $date_operation;
        parent::__construct();
    }

    protected function sendSms()
    {
    }

    protected function sendEmail()
    {
        ['first_name' => $first_name, 'last_name' => $last_name ,'email' => $email] = $this->patient;
        $full_name = $first_name . ' ' . $last_name;
        $body = view('emails.pre-inscription-patient', ['title' => 'Pre-Inscripcion de operación', 'full_name' => $full_name,
            'url' => $this->url, 'date_operation' => $this->date_operation])->render();
        $this->pigeon->buildEmail($email, $full_name, 'Huinganal - Pre-Inscripcion de operación', $body);
    }

    protected function sendFirebase()
    {
    }

    protected function sendPusher()
    {
        // TODO: Implement sendPusher() method.
    }
}
