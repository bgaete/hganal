<?php


namespace App\Packages\Hydra\Actions;


use App\Packages\Hydra\Hydra;

class HydraTestWelcome extends Hydra
{
    private $patient;

    public function __construct($patient)
    {
        $this->patient = $patient;
        parent::__construct();
    }

    protected function sendSms()
    {
        ['full_name' => $full_name] = $this->patient;
        $message = "Hola {$full_name}, bienvenido a Doctor Meet.";

        $this->pigeon->buildSms($this->patient->phone, $message);
    }

    protected function sendEmail()
    {
        ['full_name' => $full_name, 'email' => $email] = $this->patient;

        $data = "<div class='title' >Hola <b>{$full_name}</b>:</div>
                    <div class='message'>
                       <p>Queremos darte la bienvenido a <b>DoctorMeet</b>.</p>
                       <p>Gracias por confiar en <b>DoctorMeet</b>.</p>
                    </div>
                 ";

        $body = view('emails.essential', ['title' => 'Bienvenido', 'data' => $data])->render();

        $this->pigeon->buildEmail($email, $full_name, 'DOCTOR MEET : Bienvenida', $body);
    }

    protected function sendFirebase()
    {
        ['full_name' => $full_name, 'firebase_token' => $firebase_token] = $this->patient;
        $message = "Hola {$full_name}, bienvenido a Doctor Meet.";

        $this->pigeon->buildFirebase($firebase_token, 'DOCTOR MEET : Bienvenida', $message);
    }

    protected function sendPusher()
    {
        // TODO: Implement sendPusher() method.
    }
}
