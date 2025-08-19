<?php

namespace App\Jobs;

use App\Models\Admin;
use App\Models\Assistant;
use App\Models\PavilionReservation;
use App\Models\Surgeon;
use App\Packages\Hydra\Actions\PavilionReservations\HydraNewPavilionReservationAdmin;
use App\Packages\Hydra\Actions\PavilionReservations\HydraNewPavilionReservationAssistant;
use App\Packages\Hydra\Actions\PavilionReservations\HydraNewPavilionReservationDoctor;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendEmailReservationCreatedJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $pavilionReservation;

    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct($pavilionReservation)
    {
        $this->pavilionReservation = $pavilionReservation;
//        $this->onQueue('low');
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        Log::info('PavilionReservation', [$this->pavilionReservation]);
        $pavilion_reservation = PavilionReservation::with([
            'patient_reception.patient_reception_exams',
            'patient',
            'surgeon',
            'pavilion'
        ])->find($this->pavilionReservation->id);

        $hydraNewPavilionReservationDoctor = new HydraNewPavilionReservationDoctor($pavilion_reservation);
        $hydraNewPavilionReservationDoctor->execute();

        if($pavilion_reservation->surgeon){
            $assistants = Surgeon::with('assistants')->find($pavilion_reservation->surgeon->id)->assistants;
            foreach ($assistants as $assistant) {
                $hydraNewPavilionReservationAssistant = new HydraNewPavilionReservationAssistant($pavilion_reservation, $assistant);
                $hydraNewPavilionReservationAssistant->execute();
            }

            $hydraNewPavilionReservationAdmin = new HydraNewPavilionReservationAdmin($pavilion_reservation);
            $hydraNewPavilionReservationAdmin->execute();
        }
    }
}
