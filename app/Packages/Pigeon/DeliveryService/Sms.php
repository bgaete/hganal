<?php

namespace App\Packages\Pigeon\DeliveryService;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class Sms
{
    private $url;
    private $api_id;
    private $data;

    public function __construct($phone, $text)
    {
        $this->url = env('PIGEON_SMS_URL', '');
        $this->api_id = env('PIGEON_SMS_API_ID', '');
        $this->builder($phone, $text);
    }

    private function builder($phone, $text)
    {
        try {

            $this->data = [
                'Id' => $this->api_id,
                'Telefono' => str_replace('+', '', $phone),
                'Texto' => $text
            ];

//            Log::info('PIGEON SMS BUILDER CREADO', [$this->data]);

        } catch (\Exception $exception) {
            $this->data = null;
            Log::error('PIGEON SMS BUILDER EXCEPTION', [$this->data, $exception->getMessage()]);
        }

    }

    public function send(): bool
    {
        try {

            $response = Http::get($this->url, $this->data);

            if ($response) {
//                Log::info('PIGEON SMS SEND ENVIADO', [$this->data, $response]);
                return true;
            }

//            Log::error('PIGEON SMS SEND NO ENVIADO', [$this->data, $response]);
            return false;

        } catch (\Exception $exception) {
            Log::error('PIGEON SMS SEND EXCEPTION', [$this->data, $exception->getMessage()]);
            return false;
        }
    }

}
