<?php


namespace App\Packages\Pigeon;


use App\Packages\Pigeon\DeliveryService\Firebase;
use App\Packages\Pigeon\DeliveryService\Sendgrid;
use App\Packages\Pigeon\DeliveryService\Sms;

class Pigeon
{
    private $sms = null;
    private $email = null;
    private $firebase = null;

    public function buildSms($phone, $text): void
    {
        $this->sms = new Sms($phone, $text);
    }

    public function buildEmail($to_email, $to_name, $subject, $body, $attachments = [], $cc = []): void
    {
        $this->email = new SendGrid($to_email, $to_name, $subject, $body, $attachments, $cc);
    }

    public function buildFirebase($user_token, $title, $body): void
    {
        $this->firebase = new Firebase($user_token, $title, $body);
    }

    public function deliveryMessage(): array
    {
        return [
            'sms' => $this->sms ? $this->sms->send() : 'Not Implemented',
            'email' => $this->email ? $this->email->send() : 'Not Implemented',
            'firebase' => $this->firebase ? $this->firebase->send() : 'Not Implemented',
        ];
    }
}
