<?php

namespace App\Packages\Hydra\Actions\PavilionBudget;

use App\Models\Room;
use App\Packages\Hydra\Hydra;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use SendGrid\Mail\Attachment;

class HydraNewPavilionBudgetDoctor extends Hydra
{
    private $surgeon;
    private $budget;

    public function __construct($pavilionBudget)
    {
        $this->budget = $pavilionBudget;
        $this->surgeon = $pavilionBudget['surgeon'];
        parent::__construct();
    }

    protected function sendSms()
    {
        // TODO: Implement sendSms() method.
    }

    /**
     * @throws \SendGrid\Mail\TypeException
     */
    protected function sendEmail()
    {
        if ($this->surgeon['email']) {

            $surgeon_full_name = $this->surgeon['full_name'];

            $data = "<div class=''>Hola <b>{$surgeon_full_name}</b>:</div>
                <div class='message'>
                    <p>Te enviamos tu presupuesto adjunto.</b>
                    </p>
                    <p>Gracias por confiar en Clínica Huinganal.</p>
                 ";

            $body = view('emails.essential', ['title' => 'Solicitud de Presupuesto', 'data' => $data])->render();

            $data = [
                'type' => 'pdf',
                'budget' => $this->budget,
                'room' => $this->budget['room_type'] ? Room::where('type',$this->budget['room_type'])->get()->first() : null
            ];

            $pdf = PDF::loadView('pdfs.budget', $data);
            $pdfOutput = $pdf->setPaper('a4', 'portrait')->setWarnings(false)->output();


            $filename = 'presupuesto-' . $this->budget['id'] . '.pdf';
            $file_encoded = base64_encode($pdfOutput);

            $attachment = new Attachment();
            $attachment->setType("application/pdf");
            $attachment->setContent($file_encoded);
            $attachment->setDisposition("attachment");
            $attachment->setFilename($filename);

            $cc = [];

            foreach ($this->surgeon['assistants'] as $assistant) {
                array_push($cc, $assistant['email']);
            }

            Log::info('cc', [$cc]);

            $this->pigeon->buildEmail($this->surgeon['email'], $this->surgeon['full_name'], 'Solicitud de Presupuesto - Clínica Huinganal', $body, [$attachment], $cc);

        }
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

