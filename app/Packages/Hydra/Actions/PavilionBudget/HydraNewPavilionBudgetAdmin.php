<?php

namespace App\Packages\Hydra\Actions\PavilionBudget;

use App\Models\Room;
use App\Packages\Hydra\Hydra;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use SendGrid\Mail\Attachment;

class HydraNewPavilionBudgetAdmin extends Hydra
{
    private $budget;

    public function __construct($pavilionBudget)
    {
        $this->budget = $pavilionBudget;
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
        $full_name = 'Clinica Huinganal';

        $data = "<div class=''>Hola <b>{$full_name}</b>:</div>
                <div class='message'>
                    <p>El presupuesto generado se encuentra adjunto.</b>
                    </p>
                    <p>Gracias por confiar en Clínica Huinganal.</p>
                 ";

        $body = view('emails.essential', ['title' => 'Nuevo Presupuesto', 'data' => $data])->render();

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

        $this->pigeon->buildEmail('presupuesto@clinicahuinganal.cl', 'Clinica Huinganal', 'CLÍNICA HUINGANAL PRESUPUESTO', $body, [$attachment]);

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

