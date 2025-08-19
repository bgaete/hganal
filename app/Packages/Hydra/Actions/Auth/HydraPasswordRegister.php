<?php

namespace App\Packages\Hydra\Actions\Auth;

use App\Packages\Hydra\Hydra;

class HydraPasswordRegister extends Hydra
{
    private $password;
    private $first_name;
    private $last_name;
    private $email;

    public function __construct($first_name, $last_name, $email, $password)
    {
        $this->first_name = $first_name;
        $this->last_name = $last_name;
        $this->email = $email;
        $this->password = $password;
        parent::__construct();
    }

    protected function sendSms()
    {
    }

    protected function sendEmail()
    {
        $full_name = $this->first_name . ' ' . $this->last_name;
        $password = $this->password;
        $body = view('emails.register-password', ['title' => 'Nueva Cuenta', 'full_name' => $full_name, 'password' => $password])->render();
        $this->pigeon->buildEmail($this->email, $full_name, 'Huinganal - Recuperación de Contraseña', $body);

    }

    protected function sendFirebase()
    {
    }

    protected function sendPusher()
    {
        // TODO: Implement sendPusher() method.
    }
}
