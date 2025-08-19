<?php

namespace App\Packages\Hydra\Actions\Auth;

use App\Packages\Hydra\Hydra;

class HydraRecoveryPassword extends Hydra
{
    private $user;

    public function __construct($user)
    {
        $this->user = $user;
        parent::__construct();
    }

    protected function sendSms()
    {
    }

    protected function sendEmail()
    {
        ['first_name' => $first_name, 'last_name' => $last_name ,'email' => $email] = $this->user;
        $full_name = $first_name . ' ' . $last_name;
        $body = view('emails.recovery-password', ['title' => 'Recuperación de Contraseña', 'auth' => $this->user])->render();
        $this->pigeon->buildEmail($email, $full_name, 'Huinganal - Recuperación de Contraseña', $body);

    }

    protected function sendFirebase()
    {
    }

    protected function sendPusher()
    {
        // TODO: Implement sendPusher() method.
    }
}
