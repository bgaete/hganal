@php
    $header_color = '#eff2f7';
    $text_header_color = '#495057';

    $headers = [
        "Fecha Cirugía",
        "Nº Pabellón",
        "Paciente",
        "RUT Paciente",
        "Cirujano",
        "Intervención",
        "Anestesista",
        "Arsenalero",
        "Enfermera",
        "Tens Pabellón",
        "Tens Anestesista",
        "Hora Ingreso Pabellón",
        "Hora Inicio Anestesia",
        "Hora Inicio Cirugía",
        "Hora Término Cirugía",
        "Tiempo de Duración",
        "Biopsia",
        "Hora Ingreso Recuperación",
        "Hora Ingreso Hospitalización",
        "Traslado",
        "Complicaciones",
        "Tipo de Anestesia",
        "Tipo de Cirugía",
        "Responsable Registro",
        "Cant. Días Hospitalización"
];
@endphp

<html lang="es">
    <table>
        <thead>
            <tr>
                @foreach ($headers as $header)
                    <th style="height:30px; font-weight: bold; background-color:{{$header_color}}; text-color:{{$text_header_color}};">{{$header}}</th>
                @endforeach
            </tr>
        </thead>
        <tbody>
            @foreach ($response['data'] as $data)
                <tr>
                    <td style="height:30px;">{{$data['pavilion_reservation']['start_date']}}</td> 
                    <td style="height:30px;">{{$data['pavilion_reservation']['pavilion']['name']}}</td>
                    <td style="height:30px;">{{$data['pavilion_reservation']['patient']['first_name']}}</td>
                    <td style="height:30px;">{{$data['pavilion_reservation']['patient']['id_number']}}</td>
                    <td style="height:30px;">{{$data['pavilion_reservation']['surgeon']['full_name']}}</td>
                    <td style="height:30px;">
                        @foreach ($data['pavilion_reservation']['procedures'] as $intervention)
                            {{$intervention['name']}}<br>
                        @endforeach
                    </td>
                    <td style="height:30px;">{{$data['anesthetist']}}</td>
                    <td style="height:30px;">{{$data['arsenalero']}}</td>
                    <td style="height:30px;">{{$data['nurse']}}</td>
                    <td style="height:30px;">{{$data['tens_pavilion']}}</td>
                    <td style="height:30px;">{{$data['tens_anesthetist']}}</td>
                    <td style="height:30px;">{{$data['pavilion_entry_date']}}</td>
                    <td style="height:30px;">{{$data['anesthesia_start_date']}}</td>
                    <td style="height:30px;">{{$data['surgery_start_date']}}</td>
                    <td style="height:30px;">{{$data['surgery_end_date']}}</td>
                    <td style="height:30px;">{{$data['duration_surgery']}}</td>
                    <td style="height:30px;">{{$data['is_biopsy'] ? 'Si' : 'No'}}</td>
                    <td style="height:30px;">{{$data['recovery_entry_date']}}</td>
                    <td style="height:30px;">{{$data['recovery_departure_date']}}</td>
                    <td style="height:30px;">{{$data['transfer']}}</td>
                    <td style="height:30px;">{{$data['complications']}}</td>
                    <td style="height:30px;">{{$data['anesthesia_type']}}</td>
                    <td style="height:30px;">{{$data['surgery_type']}}</td>
                    <td style="height:30px;">{{$data['record_responsible']}}</td>
                    <td style="height:30px;">{{$data['days_hospitalized']}}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</html>
