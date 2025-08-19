@extends('pdfs.base')
@section('title', 'Presupuesto')
@section('content')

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
<table class="table table-borderless table-padding-0">
    <thead>
        <tr>
            @foreach ($headers as $header)
            <th class="vertical-center compact-col bold">{{$header}}</th>
            @endforeach
        </tr>
    </thead>
    <tbody>
        @foreach ($patient_rosters as $data)
        <tr>
            <td>{{$data['pavilion_reservation']['start_date']}}</td>
            <td>{{$data['pavilion_reservation']['pavilion']['name']}}</td>
            <td>{{$data['pavilion_reservation']['patient']['first_name']}}</td>
            <td>{{$data['pavilion_reservation']['patient']['id_number']}}</td>
            <td>{{$data['pavilion_reservation']['surgeon']['full_name']}}</td>
            <td>
                @foreach ($data['pavilion_reservation']['procedures'] as $intervention)
                {{$intervention['name']}}<br>
                @endforeach
            </td>
            <td>{{$data['anesthetist']}}</td>
            <td>{{$data['arsenalero']}}</td>
            <td>{{$data['nurse']}}</td>
            <td>{{$data['tens_pavilion']}}</td>
            <td>{{$data['tens_anesthetist']}}</td>
            <td>{{$data['pavilion_entry_date']}}</td>
            <td>{{$data['anesthesia_start_date']}}</td>
            <td>{{$data['surgery_start_date']}}</td>
            <td>{{$data['surgery_end_date']}}</td>
            <td>{{$data['duration_surgery']}}</td>
            <td>{{$data['is_biopsy'] ? 'Si' : 'No'}}</td>
            <td>{{$data['recovery_entry_date']}}</td>
            <td>{{$data['recovery_departure_date']}}</td>
            <td>{{$data['transfer']}}</td>
            <td>{{$data['complications']}}</td>
            <td>{{$data['anesthesia_type']}}</td>
            <td>{{$data['surgery_type']}}</td>
            <td>{{$data['record_responsible']}}</td>
            <td>{{$data['days_hospitalized']}}</td>

        </tr>
        @endforeach
    </tbody>
</table>

</html>

@endsection

@section('styles')
<style>
    table {
        width: 100%;
        border-collapse: collapse;
    }

    body {
        /*letter-spacing: 0.5px;*/
        font-size: 8px;
        line-height: 8px;
    }

    .table-padding-0 td,
    .table-padding-0 th {
        margin: 0;
        padding: 2px 2px;
        /* height: 20px; */
    }

    th {
        color: white;
        background-color: teal;
    }

    .text-budget {
        font-size: 24px;
        letter-spacing: 1px;
    }

    .compact-col {
        width: 60px;
        text-align: center;
    }

    .vertical-center {
        vertical-align: middle !important;
    }
</style>
@endsection