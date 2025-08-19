<?php


namespace App\Packages\Hydra\Actions;


use App\Packages\Hydra\Hydra;

class BaseClass extends Hydra
{
    public function __construct()
    {
        parent::__construct();
    }

    protected function sendSms()
    {
        // TODO: Implement sendSms() method.
    }

    protected function sendEmail()
    {
        // TODO: Implement sendEmail() method.
    }

    protected function sendFirebase()
    {
        // TODO: Implement sendFirebase() method.
    }

    protected function sendPusher()
    {
        // TODO: Implement sendPusher() method.
    }
}
