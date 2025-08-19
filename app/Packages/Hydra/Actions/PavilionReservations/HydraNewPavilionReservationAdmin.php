<?php

namespace App\Packages\Hydra\Actions\PavilionReservations;

use App\Models\Pavilion;
use App\Packages\Hydra\Hydra;
use Carbon\Carbon;
use Maatwebsite\Excel\Concerns\ToArray;

class HydraNewPavilionReservationAdmin extends Hydra
{
    private $patient;
    private $surgeon;
    private $pavilion;
    private $pavilion_reservation;

    public function __construct($pavilion_reservation)
    {
        $this->pavilion_reservation = $pavilion_reservation;
        $this->patient = $pavilion_reservation->patient;
        $this->surgeon = $pavilion_reservation->surgeon;
        $this->pavilion = $pavilion_reservation->pavilion;
        parent::__construct();
    }

    protected function sendSms()
    {
        // TODO: Implement sendSms() method.
    }

    protected function sendEmail()
    {
        if (!($this->surgeon && $this->surgeon->email)) {
            return;
        }

        try {
            $patient_full_name = $this->patient->full_name;
            $surgeon_full_name = '';

            $firstNameParts = preg_split('/\s+/', trim($this->surgeon->first_name));

            $surgeon_full_name = (count($firstNameParts) === 1)
                ? trim(implode(' ', array_filter([
                    $this->surgeon->first_name,
                    $this->surgeon->last_name ?? '',
                    $this->surgeon->second_last_name ?? '',
                ])))
                : $this->surgeon->first_name;

            $patient_birthdate = Carbon::parse($this->patient->birthdate)->format('d-m-Y');
            $schedule_date = Carbon::parse($this->pavilion_reservation->start_date)->format('d-m-Y');
            $schedule_start_time = Carbon::parse($this->pavilion_reservation->start_date)->format('H:i:s');
            $schedule_end_time = Carbon::parse($this->pavilion_reservation->end_date)->format('H:i:s');
            $pavilion_name = $this->pavilion
                ? $this->pavilion->code . ' - ' . $this->pavilion->name
                : 'Sin Pabellón Asignado';

	    if ($this->pavilion) {
	    	$pavilion_data = Pavilion::with('clinic')->where('id', $this->pavilion->id)->first();
	    } else {
	    	$pavilion_data = null;
	    }
 
            $clinic_name =  $pavilion_data ? $pavilion_data->clinic->name : 'Sin Clínica Asignada';

            $procedures = '';
            foreach ($this->pavilion_reservation->procedures as $surgery) {
                $procedures .= "<tr><td>{$surgery['code']} - {$surgery['name']}</td><td>{$surgery['time_block']}</td></tr>";
            }

            $supplies = '';
            if (!empty($this->pavilion_reservation->supplies) && is_array($this->pavilion_reservation->supplies)) {
                foreach ($this->pavilion_reservation->supplies as $supply) {
                    $supplies .= "<tr><td>{$supply['code']}</td><td>{$supply['description']}</td></tr>";
                }
            }

            $team = '';
            foreach ($this->pavilion_reservation->surgeon_team as $surgeon_team) {
                $team .= "<tr><td>{$surgeon_team['first_name']} {$surgeon_team['last_name']}</td><td>{$surgeon_team['role']}</td></tr>";
            }

            $require_anesthetist_staff = $this->pavilion_reservation->require_anesthetist_staff ? 'SI' : 'NO';
            $latex_allergy = $this->pavilion_reservation->latex_allergy ? 'SI' : 'NO';
            $is_hospitalized = $this->pavilion_reservation->is_hospitalized ? 'SI' : 'NO';

            $is_hospitalized_data = '';
            if ($this->pavilion_reservation->is_hospitalized) {
                $room = $this->pavilion_reservation->room_type === 'INDIVIDUAL' ? 'Individual' : 'Compartida';
                $is_hospitalized_data = "
                    <tr><td>Noches de Hospitalización</td><td>{$this->pavilion_reservation->hospitalized_days}</td></tr>
                    <tr><td>Tipo de Habitación</td><td>{$room}</td></tr>";
            }

            $reservation = $this->pavilion_reservation->reservation_status === 'CREATED' ? 'solicitado' : 'reservado';

            $data = "<div class=''>Hola <b>Administración Huinganal</b>:</div>
                <div class='message'>
                    <p>Se ha {$reservation} <b>el pabellón {$pavilion_name}</b> en la Clínica {$clinic_name} por parte del profesional <b>{$surgeon_full_name}</b> para el día <b>{$schedule_date}</b> de las <b>{$schedule_start_time}</b> hasta las <b>{$schedule_end_time}</b></p>
                    <table><tbody>
                        <tr><th colspan='2'><b>Procedimientos</b></th></tr>
                        {$procedures}
                        <tr><th colspan='2'><b>Insumos</b></th></tr>
                        {$supplies}
                        <tr><th colspan='2'><b>Datos Paciente</b></th></tr>
                        <tr><td>RUT</td><td>{$this->patient->id_number}</td></tr>
                        <tr><td>Nombres</td><td>{$patient_full_name}</td></tr>
                        <tr><td>F. de Nac.</td><td>{$patient_birthdate}</td></tr>
                        <tr><td>Edad</td><td>{$this->patient->age} años</td></tr>
                        <tr><td>Teléfono</td><td>{$this->patient->phone_code} {$this->patient->phone}</td></tr>
                        <tr><td>Email</td><td>{$this->patient->email}</td></tr>
                        <tr><td>Nombre del Contacto</td><td>{$this->patient->contact_name}</td></tr>
                        <tr><td>Teléfono del Contacto</td><td>{$this->patient->contact_phone_code} {$this->patient->contact_phone}</td></tr>
                        <tr><td>Dirección</td><td>{$this->patient->address}</td></tr>
                        <tr><th colspan='2'><b>Datos Equipo</b></th></tr>
                        {$team}
                        <tr><th colspan='2'><b>Información adicional</b></th></tr>
                        <tr><td>Requiere anestesista de staff</td><td>{$require_anesthetist_staff}</td></tr>
                        <tr><td>Requiere Hospitalización</td><td>{$is_hospitalized}</td></tr>
                        {$is_hospitalized_data}
                        <tr><td>Alergia al Látex</td><td>{$latex_allergy}</td></tr>
                        <tr><td>Otras Alergias</td><td>{$this->pavilion_reservation->other_allergies}</td></tr>
                        <tr><td>Requerimiento específico de instrumental quirúrgico solicitado a la clínica</td><td>{$this->pavilion_reservation->surgical_instruments}</td></tr>
                        <tr><td>Requerimientos Especiales de Insumos Clínicos y/o Equipos</td><td>{$this->pavilion_reservation->special_clinical_supplies_equipment}</td></tr>
                        <tr><td>Otras Observaciones</td><td>{$this->pavilion_reservation->other_observations}</td></tr>
                        <tr><th colspan='2'><b>Agendamiento</b></th></tr>
                        <tr><td>Pabellón</td><td>{$pavilion_name} | {}</td></tr>
                        <tr><td>Fecha</td><td>{$schedule_date}</td></tr>
                        <tr><td>Desde</td><td>{$schedule_start_time}</td></tr>
                        <tr><td>Hasta</td><td>{$schedule_end_time}</td></tr>
                    </tbody></table>
                    <p>Gracias por confiar en Clínica Huinganal.</p>
                </div>";

            $title = $this->pavilion_reservation->reservation_status === 'CREATED'
                ? 'Nueva Solicitud'
                : 'Solicitud de Presupuesto';

            $subject = $this->pavilion_reservation->reservation_status === 'CREATED'
                ? 'CLÍNICA HUINGANAL NUEVA SOLICITUD RESERVA'
                : 'Solicitud de Presupuesto - Clínica Huinganal';

            $body = view('emails.essential', [
                'title' => $title,
                'data' => $data
            ])->render();

            $this->pigeon->buildEmail(
                'agendapabellones@clinicahuinganal.cl',
                'Administración Huinganal',
                $subject,
                $body
            );

        } catch (\Throwable $e) {
            \Log::error('Error al enviar email de pabellón a Administración Huinganal', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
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
