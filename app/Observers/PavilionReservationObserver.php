<?php

namespace App\Observers;

use App\Jobs\SendEmailReservationCreatedJob;
use App\Jobs\SendEmailReservationUpdatedJob;
use App\Models\PavilionReservation;


class PavilionReservationObserver
{
    /**
     * Handle the PavilionReservation "created" event.
     *
     * @param PavilionReservation $pavilionReservation
     * @return void
     */
    public function created(PavilionReservation $pavilionReservation)
    {
        SendEmailReservationCreatedJob::dispatch($pavilionReservation);
    }

    /**
     * Handle the PavilionReservation "updated" event.
     *
     * @param PavilionReservation $pavilionReservation
     * @return void
     */
    public function updated(PavilionReservation $pavilionReservation)
    {
        if($pavilionReservation->isDirty('reservation_status')){
            SendEmailReservationUpdatedJob::dispatch($pavilionReservation);
        }
    }

    /**
     * Handle the PavilionReservation "deleted" event.
     *
     * @param PavilionReservation $pavilionReservation
     * @return void
     */
    public function deleted(PavilionReservation $pavilionReservation)
    {
        //
    }

    /**
     * Handle the PavilionReservation "restored" event.
     *
     * @param PavilionReservation $pavilionReservation
     * @return void
     */
    public function restored(PavilionReservation $pavilionReservation)
    {
        //
    }

    /**
     * Handle the PavilionReservation "force deleted" event.
     *
     * @param PavilionReservation $pavilionReservation
     * @return void
     */
    public function forceDeleted(PavilionReservation $pavilionReservation)
    {
        //
    }
}
