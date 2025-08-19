<?php

namespace App\Jobs;

use App\Models\PavilionReservation;
use App\Packages\Hydra\Actions\PavilionReservations\HydraPavilionReservationApproved;
use App\Packages\Hydra\Actions\PavilionReservations\HydraPavilionReservationRejected;
use App\Packages\Hydra\Actions\PavilionReservations\HydraPavilionReservationCancelled;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendEmailReservationUpdatedJob implements ShouldQueue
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

        $new_status = $this->pavilionReservation->reservation_status;

        if($new_status == PavilionReservation::REQUEST_STATUS['ACCEPTED']){
            $pavilion_reservation = PavilionReservation::with([
                'patient_reception.patient_reception_exams',
                'patient',
                'surgeon.assistants',
                'pavilion'
            ])->find($this->pavilionReservation->id);

            $hydraPavilionReservationApproved = new HydraPavilionReservationApproved($pavilion_reservation);
            $hydraPavilionReservationApproved->execute();

            $assistants = $pavilion_reservation->surgeon->assistants;
            foreach ($assistants as $assistant){
                $hydraPavilionReservationApproved = new HydraPavilionReservationApproved($pavilion_reservation, $assistant);
                $hydraPavilionReservationApproved->execute();
            }

        }

        if($new_status == PavilionReservation::REQUEST_STATUS['REJECTED']){
            $pavilion_reservation = PavilionReservation::with([
                'patient_reception.patient_reception_exams',
                'patient',
                'surgeon.assistants',
                'pavilion'
            ])->find($this->pavilionReservation->id);

            $hydraPavilionReservationRejected = new HydraPavilionReservationRejected($pavilion_reservation);
            $hydraPavilionReservationRejected->execute();

            $assistants = $pavilion_reservation->surgeon->assistants;
            foreach ($assistants as $assistant){
                $hydraPavilionReservationApproved = new HydraPavilionReservationRejected($pavilion_reservation, $assistant);
                $hydraPavilionReservationApproved->execute();
            }
        }

        if($new_status == PavilionReservation::REQUEST_STATUS['CANCELLED']){
            $pavilion_reservation = PavilionReservation::with([
                'patient_reception.patient_reception_exams',
                'patient',
                'surgeon.assistants',
                'pavilion'
            ])->find($this->pavilionReservation->id);

            $hydraPavilionReservationCanceled = new HydraPavilionReservationCancelled($pavilion_reservation);
            $hydraPavilionReservationCanceled->execute();

            $assistants = $pavilion_reservation->surgeon->assistants;
            foreach ($assistants as $assistant){
                $hydraPavilionReservationApproved = new HydraPavilionReservationCancelled($pavilion_reservation, $assistant);
                $hydraPavilionReservationApproved->execute();
            }
        }

    }
}
