<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\PavilionReservation;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class RevertUnassignedAcceptedReservations extends Command
{
    protected $signature = 'reservations:revert-unassigned';
    protected $description = 'Cambia a PENDING todas las reservas ACCEPTED sin pabellón asignado';

    public function handle(): int
    {
        $this->info('Iniciando proceso para revertir reservas sin pabellón asignado...');

        try {
            $affected = PavilionReservation::whereNull('pavilion_id')
                ->where('reservation_status', PavilionReservation::REQUEST_STATUS['ACCEPTED'])
                ->update(['reservation_status' => PavilionReservation::REQUEST_STATUS['CREATED']]);

            $this->info("Reservas actualizadas: {$affected}");
            Log::info("reservations:revert-unassigned ejecutado. Total actualizadas: {$affected}");

            return Command::SUCCESS;

        } catch (\Exception $e) {
            $this->error("Error: " . $e->getMessage());
            Log::error("Error en reservations:revert-unassigned", ['exception' => $e]);
            return Command::FAILURE;
        }
    }
}

