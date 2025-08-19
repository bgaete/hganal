<?php

namespace App\Console\Commands;
use App\Models\PavilionReservation;
use App\Packages\Hydra\Actions\PatientPreInscription\HydraPatientPreInscription;
use Illuminate\Console\Command;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;

class SendPreInscriptionPatient extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'command:sendPreInscriptionPatient';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Envia el email de preinscripcion al paciente';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle(): void
    {
        try {
            $token = Str::random(60);
            $url = env('APP_URL') . '/pre-inscription/' . $token;

            $pavilionReservations = PavilionReservation::with('patient')
                ->where('reservation_status', 'ACCEPTED')->whereDate('start_date', Carbon::tomorrow())->get();
            foreach ($pavilionReservations as $pavilionReservation) {

                $pavilionReservation->token_pre_inscription = $token;
                $pavilionReservation->save();

                $hydraPreInscription = new HydraPatientPreInscription($pavilionReservation->patient, $url,
                    Carbon::parse( $pavilionReservation->start_date));

                $hydraPreInscription->execute();
            }

        }catch (\Exception $e) {
            echo $e->getMessage();

            Log::error('SendPreInscriptionPatient General', ["response" => $e->getMessage()]);
        }
    }
}
