<?php

namespace App\Packages\Hydra\Actions\PavilionReservations;

use App\Packages\Hydra\Hydra;
use Carbon\Carbon;

class HydraPavilionReservationCancelled extends Hydra
{
    private $destiny_object;
    private $patient;
    private $surgeon;
    private $pavilion;
    private $pavilion_reservation;

    public function __construct($pavilion_reservation, $destiny_object= null)
    {
        $this->pavilion_reservation = $pavilion_reservation;
        $this->patient = $pavilion_reservation->patient;
        $this->surgeon = $pavilion_reservation->surgeon;
        $this->pavilion = $pavilion_reservation->pavilion;
        $this->destiny_object = $destiny_object;

        parent::__construct();
    }

    protected function sendSms()
    {
        // TODO: Implement sendSms() method.
    }

    protected function sendEmail()
    {
        if ($this->surgeon->email) {


            $destiny_name =  $this->destiny_object->full_name ?? $this->surgeon->full_name;
            $patient_full_name = $this->patient->full_name;
            $patient_birthdate = Carbon::parse($this->patient->birthdate)->format('d-m-Y');
            $schedule_date = Carbon::parse($this->pavilion_reservation->start_date)->format('d-m-Y');
            $schedule_start_time = Carbon::parse($this->pavilion_reservation->start_date)->format('H:i:s');
            $schedule_end_time = Carbon::parse($this->pavilion_reservation->end_date)->format('H:i:s');
            $pavilion_name = $this->pavilion ? $this->pavilion->code . ' - ' . $this->pavilion->name : 'Sin Pabellón Asignado';

            $procedures = '';

            foreach ($this->pavilion_reservation->procedures as $surgery) {
                $procedures .= "<tr>
                        <td>
                            {$surgery['code']} - {$surgery['name']}
                        </td>
                        <td>
                            {$surgery['time_block']}
                        </td>
                    </tr>";
            }

            $supplies = '';
            if (isset($this->pavilion_reservation->supplies) && is_array($this->pavilion_reservation->supplies)) {

                foreach ($this->pavilion_reservation->supplies as $supply) {
                    $supplies .= "<tr>
                        <td>
                            {$supply['code']}
                        </td>
                        <td>
                            {$supply['description']}
                        </td>
                    </tr>";
                }
            }

            $team = '';

            foreach ($this->pavilion_reservation->surgeon_team as $surgeon_team) {
                $team .= "<tr>
                        <td>
                            {$surgeon_team['first_name']} {$surgeon_team['last_name']}
                        </td>
                        <td>
                            {$surgeon_team['role']}
                        </td>
                    </tr>";
            }

            $require_anesthetist_staff = $this->pavilion_reservation->require_anesthetist_staff ? 'SI' : 'NO';
            $is_hospitalized = $this->pavilion_reservation->is_hospitalized ? 'SI' : 'NO';
            $is_hospitalized_data = '';

            if ($this->pavilion_reservation->is_hospitalized) {
                $room = $this->pavilion_reservation->room_type == 'INDIVIDUAL' ? 'Individual' : 'Compartida';
                $is_hospitalized_data .= "<tr>
                                <td>Noches de Hospitalización</td>
                                <td>{$this->pavilion_reservation->hospitalized_days}</td>
                            </tr>
                            <tr>
                        <td>Tipo de Habitación</td>
                        <td>{$room}</td>
                    </tr>";
            }
            $reservation = $this->pavilion_reservation->reservation_status == 'CREATED' ? "solicitado " : "reservado";
            $data = "<div class=''>Hola <b>{$destiny_name}</b>:</div>
                <div class='message'>
                    <p>Tu reserva en pabellón<b> {$pavilion_name}</b> para el día <b>{$schedule_date}</b> de las <b>{$schedule_start_time}</b> hasta las <b>{$schedule_end_time}</b> ha sido cancelada por el siguiente motivo:
                    </p>
                    <p>{$this->pavilion_reservation->reservation_status_message}</p>
                    <table>
                        <tbody>
                            <tr>
                                <th colspan='2'><b>Procedimientos</b></th>
                            </tr>
                            {$procedures}
                            <tr>
                                <th colspan='2'><b>Insumos</b></th>
                            </tr>
                            {$supplies}
                            <tr>
                                <th colspan='2'><b>Datos Paciente</b></th>
                            </tr>
                            <tr>
                                <td>RUT</td>
                                <td>{$this->patient->id_number}</td>
                            </tr>
                            <tr>
                                <td>Nombres</td>
                                <td>{$patient_full_name}</td>
                            </tr>
                            <tr>
                                <td>F. de Nac.</td>
                                <td>{$patient_birthdate}</td>
                            </tr>
                            <tr>
                                <td>Edad</td>
                                <td>{$this->patient->age} años</td>
                            </tr>
                            <tr>
                                <td>Teléfono</td>
                                <td>{$this->patient->phone_code} {$this->patient->phone}</td>
                            </tr>
                            <tr>
                                <td>Email</td>
                                <td>{$this->patient->email}</td>
                            </tr>
                            <tr>
                                <td>Nombre del Contacto</td>
                                <td>{$this->patient->contact_name}</td>
                            </tr>
                            <tr>
                                <td>Teléfono del Contacto</td>
                                <td>{$this->patient->contact_phone_code} {$this->patient->contact_phone}</td>
                            </tr>
                            <tr>
                                <td>Dirección</td>
                                <td>{$this->patient->address}</td>
                            </tr>
                            <tr>
                                <th colspan='2'><b>Datos Equipo</b></th>
                            </tr>
                            {$team}
                            <tr>
                                <th colspan='2'><b>Información adicional</b></th>
                            </tr>
                            <tr>
                                <td>Requiere anestesista de staff</td>
                                <td>{$require_anesthetist_staff}</td>
                            </tr>
                            <tr>
                                <td>Requiere Hospitalización</td>
                                <td>{$is_hospitalized}</td>
                            </tr>
                            {$is_hospitalized_data}

                            <tr>
                                <td>Otras Alergias</td>
                                <td>{$this->pavilion_reservation->other_allergies}</td>
                            </tr>
                            <tr>
                                <td>Otras Observaciones</td>
                                <td>{$this->pavilion_reservation->other_observations}</td>
                            </tr>
                            <tr>
                                <th colspan='2'><b>Agendamiento</b></th>
                            </tr>
                            <tr>
                                <td>Pabellón</td>
                                <td>{$pavilion_name}</td>
                            </tr>
                            <tr>
                                <td>Fecha</td>
                                <td>{$schedule_date}</td>
                            </tr>
                            <tr>
                                <td>Desde</td>
                                <td>{$schedule_start_time}</td>
                            </tr>
                            <tr>
                                <td>Hasta</td>
                                <td>{$schedule_end_time}</td>
                            </tr>
                        </tbody>
                    </table>
                    <p>Gracias por confiar en Clínica Huinganal.</p>
                 ";

            $body = view('emails.essential', ['title' => 'Reserva Cancelada', 'data' => $data])->render();

            $this->pigeon->buildEmail($this->destiny_object ? $this->destiny_object->email : $this->surgeon->email, $destiny_name, 'CLÍNICA HUINGANAL SOLICITUD CANCELADA', $body);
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

