<?php

namespace App\Packages\Pigeon\DeliveryService;

use Illuminate\Support\Facades\Log;
use SendGrid\Mail\Mail;

class Sendgrid
{
    private $api_key;
    private $from_email;
    private $from_name;
    private $email;

    public function __construct($to_email, $to_name, $subject, $body, $attachments = [], $cc = [])
    {
        // Establece la codificación interna 
        mb_internal_encoding("UTF-8");
        
        // Obtener datos de configuración
        $this->from_email = env('PIGEON_SENDGRID_FROM_EMAIL');
        
        // Solución directa: usar el nombre correcto con acentos en lugar de leerlo de .env
        // Esto asegura que no habrá problemas de codificación
        $this->from_name = 'Clínica Huinganal';
        
        $this->api_key = env('PIGEON_SENDGRID_APP_KEY');
        
        // El asunto también puede tener problemas de codificación, arreglarlo si contiene "CLÍNICA HUINGANAL"
        if (stripos($subject, 'CLINICA HUINGANAL') !== false) {
            $subject = str_replace('CLINICA HUINGANAL', 'CLÍNICA HUINGANAL', $subject);
        }
        
        // Asegurar que el nombre del destinatario esté bien codificado
        if ($to_name === 'Administración Huinganal') {
            $to_name = 'Administración Huinganal'; // Asegurar que está bien codificado
        }
        
        Log::info('From name hardcodeado:', [$this->from_name]);
        
        $this->builder($to_email, $to_name, $subject, $body, $attachments, $cc);
    }

    private function builder($to_email, $to_name, $subject, $body, $attachments = [], $cc = [])
    {
      
        try {
            $this->email = new Mail();
            
            // Establecer los datos del correo
            $this->email->setFrom($this->from_email, $this->from_name);
            $this->email->setSubject($subject);
            $this->email->addTo($to_email, $to_name);
            
            // NO AÑADIR Content-Type como header personalizado - SendGrid lo rechaza
            
            // Asegurar que el cuerpo HTML tenga charset UTF-8
            if (strpos($body, '<head>') !== false && strpos($body, '<meta charset') === false) {
                $body = str_replace('<head>', '<head><meta charset="UTF-8">', $body);
            }
            
            // Verificación de registro para depuración
            Log::info('From name antes de envío final:', [$this->from_name]);
            
            // SOLUCIÓN: Eliminar duplicados y evitar que TO aparezca en CC
            if (count($cc) > 0) {
                // Eliminar duplicados del array CC
                $cc = array_unique($cc);
                
                // Remover el email TO del CC para evitar duplicados
                $cc = array_filter($cc, function($email) use ($to_email) {
                    return strtolower(trim($email)) !== strtolower(trim($to_email));
                });
                
                // Log para debugging
                Log::info('CC emails after deduplication:', [
                    'to_email' => $to_email,
                    'cc_emails' => $cc
                ]);
                
                foreach ($cc as $email_cc) {
                    if (!empty(trim($email_cc))) {
                        $this->email->addCc(trim($email_cc));
                    }
                }
            }
            
            // Añadir contenido con el tipo MIME correcto
            $this->email->addContent("text/html", $body);
            
            if (count($attachments)) {
                $this->email->addAttachments($attachments);
            }

        } catch (\Exception $exception) {
            $this->email = null;
            Log::error('PIGEON SENDGRID BUILDER EXCEPTION', [
                'message' => $exception->getMessage(),
                'trace' => $exception->getTraceAsString()
            ]);
        }
    }

    public function send(): bool
    {
        try {
            if ($this->email === null) {
                Log::error('Email object is null, cannot send');
                return false;
            }
            
            $sendgrid = new \SendGrid($this->api_key);
            $response = $sendgrid->send($this->email);

            if ($response->statusCode() == 202) {
                Log::info('PIGEON SENDGRID EMAIL ENVIADO CORRECTAMENTE');
                return true;
            } else {
                // Registrar detalles del error
                Log::error('Verificar Sender - Código HTTP: ' . $response->statusCode(), [
                    'headers' => $response->headers(),
                    'body' => $response->body()
                ]);
                return false;
            }
        } catch (\Exception $exception) {
            Log::error('PIGEON SENDGRID SEND EXCEPTION', [
                'message' => $exception->getMessage(),
                'trace' => $exception->getTraceAsString()
            ]);
            return false;
        }
    }
}