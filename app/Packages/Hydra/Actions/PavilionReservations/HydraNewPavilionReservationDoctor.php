<?php


namespace App\Packages\Hydra\Actions\PavilionReservations;


use App\Packages\Hydra\Hydra;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use App\Models\Pavilion;

class HydraNewPavilionReservationDoctor extends Hydra
{
    private $patient;
    private $surgeon;
    private $pavilion;
    private $price;
    private $pavilion_reservation;

    public function __construct($pavilion_reservation)
    {
        $this->pavilion_reservation = $pavilion_reservation;
        $this->patient = $pavilion_reservation->patient;
        $this->surgeon = $pavilion_reservation->surgeon;
        $this->pavilion = $pavilion_reservation->pavilion;
        $this->price = $pavilion_reservation->price;
        parent::__construct();
    }

    protected function sendSms()
    {
        // TODO: Implement sendSms() method.
    }

    protected function sendEmail()
    {
        if ($this->surgeon && $this->surgeon->email) {

            $patient_full_name = $this->patient->full_name;
            $surgeon_full_name = $this->surgeon->full_name;


            $patient_birthdate = Carbon::parse($this->patient->birthdate)->format('d-m-Y');
            $schedule_date = Carbon::parse($this->pavilion_reservation->start_date)->format('d-m-Y');
            $schedule_start_time = Carbon::parse($this->pavilion_reservation->start_date)->format('H:i:s');
            $schedule_end_time = Carbon::parse($this->pavilion_reservation->end_date)->format('H:i:s');
            $pavilion_name = $this->pavilion ? $this->pavilion->code . ' - ' . $this->pavilion->name : 'Sin Pabellón Asignado';
            //$pavilion_data = Pavilion::with('clinic')->where('id', $this->pavilion->id)->first();
            //$clinic_name = $pavilion_data->clinic->name ?? 'Sin Clínica Asignada';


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

            if ($this->surgeon) {
                $team .= "<tr>
                                <td>Cirujano</td>
                                <td>{$this->surgeon->full_name}</td>
                        </tr>";
            }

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
            $total_clinical_samples_prices = '';
            $total_extra_time = '';
            $total_overtime_anesthetist = '';
            $total_anesthetist = '';
            $total_discount_procedure ='';
            $discount_anesthetist ='';
            $total_extra_night = '';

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

            if(isset($this->price['totals']['total_clinical_samples_prices']) && $this->price['totals']['total_clinical_samples_prices']!==0){
                $total_clinical_samples_prices = "
                <tr>
                    <td>Muestras</td>
                    <td>$". number_format( $this->price['totals']['total_clinical_samples_prices'], 0, ',', '.') . "</td>
                </tr>";
            }

            if(isset($this->price['totals']['subtotal_anesthetist']) && $this->price['totals']['subtotal_anesthetist']!==0) {
                $total_anesthetist = "<tr>
                                    <td>Anestesista</td>
                                    <td>$" . number_format($this->price['totals']['subtotal_anesthetist'], 0, ',', '.') . "</td>
                                </tr>";
            }

            if(isset($this->price['totals']['total_overtime_anesthetist']) && $this->price['totals']['total_overtime_anesthetist']!==0) {
                $total_overtime_anesthetist = "<tr>
                                    <td>Hora extra anestesista</td>
                                    <td>$" . number_format($this->price['totals']['total_overtime_anesthetist'], 0, ',', '.') . "</td>
                                </tr>";
            }

            if(isset($this->price['totals']['total_extra_time']) && $this->price['totals']['total_extra_time']!==0) {
                $total_extra_time = "<tr>
                                    <td>Cobros extras</td>
                                    <td>$" . number_format($this->price['totals']['total_extra_time'], 0, ',', '.') . "</td>
                                </tr>";
            }

            if(isset($this->price['totals']['total_extra_night']) && $this->price['totals']['total_extra_night']!==0) {
                $total_extra_night = "<tr>
                                    <td>Noches adicionales</td>
                                    <td>$" . number_format($this->price['totals']['total_extra_night'], 0, ',', '.') . "</td>
                                </tr>";
            }
            if(isset($this->price['totals']['total_discount_procedure']) && $this->price['totals']['total_discount_procedure']!==0) {
                $total_discount_procedure = "<tr>
                                                <td>Descuentos Procedimiento</td>
                                                <td>$" . number_format($this->price['totals']['total_discount_procedure'], 0, ',', '.') . "</td>
                                            </tr>";
            }

            if(isset($this->price['totals']['discount_anesthetist']) && $this->price['totals']['discount_anesthetist']!==0){
                $discount_anesthetist = "<tr>
                                            <td>Descuento Anestesista</td>
                                            <td>$" . number_format($this->price['totals']['discount_anesthetist'], 0, ',', '.') . "</td>
                                        </tr>";
            }
            $reservation = $this->pavilion_reservation->reservation_status == 'CREATED' ? "solicitado " : "reservado";

            $procedure_prices = '';
            foreach ($this->price['procedures'] as $procedure){
                $procedure_prices .= "<tr>
                            <td>".$procedure['name']."</td>
                            <td>$".number_format( $procedure['subtotal'], 0, ',', '.') ."</td>
                        </tr>";
            }


            $supplies_prices = '';
            foreach ($this->price['supplies'] as $supply){
                $supplies_prices .= "<tr>
                            <td>".$supply['code']."</td>
                            <td>".$supply['quantity']."</td>
                            <td>$".number_format( $supply['subtotal'], 0, ',', '.') ."</td>
                        </tr>";
            }


            $data = "<div class=''>Hola <b>{$surgeon_full_name}</b>:</div>
                <div class='message'>
                    <p>Se ha ".$reservation." el pabellón <b>{$pavilion_name}</b> para el día <b>{$schedule_date}</b> de las <b>{$schedule_start_time}</b> hasta las <b>{$schedule_end_time}</b>
                    </p>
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
                            </tr>
                        </tbody>
                    </table>
                    <p>Gracias por confiar en Clínica Huinganal.</p>
                 ";

            $body = view('emails.essential', ['title' => $this->pavilion_reservation->reservation_status == 'CREATED' ? 'Nueva Solicitud' : 'Solicitud de Presupuesto', 'data' => $data])->render();
            $this->pigeon->buildEmail($this->surgeon->email, $this->surgeon->full_name, $this->pavilion_reservation->reservation_status == 'CREATED' ? 'CLÍNICA HUINGANAL NUEVA SOLICITUD RESERVA' : 'Solicitud de Presupuesto - Clínica Huinganal', $body);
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

