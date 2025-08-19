<?php

namespace App\Packages\Pigeon\DeliveryService;

use Illuminate\Support\Facades\Log;

class Firebase
{
    private $server_api_key;
    private $headers;
    private $data;

    public function __construct($user_token, $title, $body)
    {
        $this->server_api_key = env('PIGEON_FIREBASE_SERVER_API_KEY');
        $this->builder($user_token, $title, $body);
    }

    private function builder($user_token, $title, $body)
    {
        try {
            $this->headers = [
                'Authorization: key=' . $this->server_api_key,
                'Content-Type: application/json',
            ];

            $this->data = json_encode([
                "registration_ids" => [$user_token],
                "notification" => [
                    "title" => $title,
                    "body" => $body,
                ]
            ]);
//            Log::info('PIGEON FIREBASE BUILDER CREADO', [$this->headers, $this->data]);
        } catch (\Exception $exception) {
            Log::info('PIGEON FIREBASE BUILDER EXCEPTION', [$this->headers, $this->data, $exception->getMessage()]);
            $this->headers = null;
            $this->data = null;
        }
    }

    public function send(): bool
    {
        try {

            $ch = curl_init();

            curl_setopt($ch, CURLOPT_URL, 'https://fcm.googleapis.com/fcm/send');
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_HTTPHEADER, $this->headers);
            curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, $this->data);

            $response = curl_exec($ch);

            if ($response) {
//                Log::info('PIGEON FIREBASE SEND ENVIADO', [$this->headers, $this->data, $response]);
                return true;
            }

//            Log::error('PIGEON FIREBASE SEND NO ENVIADO', [$this->headers, $this->data, $response]);
            return false;

        } catch (\Exception $exception) {
            Log::error('PIGEON FIREBASE SEND EXCEPTION', [$this->headers, $this->data, $exception->getMessage()]);
            return false;
        }
    }
}
