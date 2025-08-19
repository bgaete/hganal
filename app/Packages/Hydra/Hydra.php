<?php

namespace App\Packages\Hydra;

use App\Packages\Pigeon\Pigeon;
use Illuminate\Support\Facades\Log;

abstract class Hydra
{
    protected $pigeon;

    public function __construct()
    {
        $this->pigeon = new Pigeon();
    }

    public function execute(): array
    {
        $pusher_response = ['pusher' => $this->sendPusher()];

        $this->sendSms();
        $this->sendEmail();
        $this->sendFirebase();

        $pigeon_response = $this->pigeon->deliveryMessage();

        $merged =  array_merge($pigeon_response, $pusher_response);

        Log::info('Hydra Pigeon', [$merged]);

        return $merged;
    }

    abstract protected function sendSms();

    abstract protected function sendEmail();

    abstract protected function sendFirebase();

    abstract protected function sendPusher();
}
