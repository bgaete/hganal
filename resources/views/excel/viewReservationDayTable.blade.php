<?php

function hoursBetween($start, $end) {
    $start = explode(':', $start);
    $end = explode(':', $end);

    $hours = $end[0] - $start[0];
    $minutes = $end[1] - $start[1];

    if ($minutes < 0) {
        $hours--;
        $minutes += 60;
    }

    return number_format($hours + ($minutes / 60), 2);
}

// Función para restar 30 minutos al cálculo de horas
function hoursBetweenWithReduction($start, $end, $reduceMinutes = 30) {
    $start = explode(':', $start);
    $end = explode(':', $end);

    $startTotalMinutes = ($start[0] * 60) + $start[1];
    $endTotalMinutes = ($end[0] * 60) + $end[1];

    $totalMinutes = $endTotalMinutes - $startTotalMinutes;

    // Restar los minutos especificados
    $totalMinutes -= $reduceMinutes;

    // Asegurar que no sea negativo
    if ($totalMinutes < 0) {
        $totalMinutes = 0;
    }

    $hours = floor($totalMinutes / 60);
    $minutes = $totalMinutes % 60;

    return number_format($hours + ($minutes / 60), 2);
}
?>

@php
    $gray = '#C0C0C0';
    $green = '#70d8c6';
@endphp

<div class="row">
    <table>
        <td colspan=17 style="font-size: 20px; text-align: center">TABLA QUIRURGICA {{$date}}</td>
    </table>
    <p></p>

    <div class="col-md-12">
        <table class="table table-bordered">
            <thead>
            <tr>
                <th style="padding: 2px; background: {{ $gray }}">Hora Pab</th>
                <th style="padding: 2px; background: {{ $gray }}">Hora Ingreso</th>
                <th style="padding: 2px; background: {{ $gray }}">DESTINO</th>
                <th style="padding: 2px; background: {{ $gray }}">HAB</th>
                <th style="padding: 2px; background: {{ $gray }}">T.Op (solic)</th>
                <th style="padding: 2px; background: {{ $gray }}">RUT</th>
                <th style="padding: 2px; background: {{ $gray }}">TELEFONO</th>
                <th style="padding: 2px; background: {{ $gray }}">PACIENTE</th>
                <th style="padding: 2px; background: {{ $gray }}">CIRUGÍAS</th>
                <th style="padding: 2px; background: {{ $gray }}">NOMBRE MEDICO (DRES)</th>
                <th style="padding: 2px; background: {{ $gray }}">ANESTESISTA</th>
                <th style="padding: 2px; background: {{ $gray }}">ALERGIAS</th>
                <th style="padding: 2px; background: {{ $gray }}">OTROS</th>
                <th style="padding: 2px; background: {{ $gray }}">OTRAS ALERGIAS</th>
                <th style="padding: 2px; background: {{ $gray }}">TIPO DE HOSPITALIZACIÓN</th>
                <th style="padding: 2px; background: {{ $gray }}">NOCHES DE HOSPITALIZACIÓN</th>
                <th style="padding: 2px; background: {{ $gray }}">OTRAS OBSERVACIONES</th>
            </tr>
            </thead>
            <tbody>
            <?php $prev_pab = ""; ?>

            @foreach ($pavilionTables as $table)
                @if ($table->pavilion_name !== $prev_pab)
                    <tr>
                        <td colspan=17 style="padding: 2px; background-color: {{ $green }}">{{ $table->pavilion_name }}</td>
                    </tr>
                    <?php $prev_pab = $table->pavilion_name; ?>
                @endif
                <tr>
                    <!-- Hora Pab -->
                    <td>
                        @if ($table->start_hour_request !== '')
                            {{ $table->start_hour_request . ' - ' . $table->end_hour_request }}
                        @else
                            {{ $table->start_hour . ' - ' . $table->end_hour }}
                        @endif
                    </td>

                    <!-- Hora Ingreso -->
                    <td>
                        @if ($table->start_hour_request !== '')
                            {{ $table->start_hour . ' - ' . $table->end_hour }}
                        @endif
                    </td>

                    <!-- DESTINO -->
                    <td>{{ $table->destine }}</td>

                    <!-- HAB -->
                    <td>

                    </td>

                    <!-- T.Op (solic) - Procedimiento quirúrgico -->
                     <td>
                        @if ($table->start_hour_request !== '')
                             {{ hoursBetweenWithReduction($table->start_hour_request, $table->end_hour_request, 30) }}h
                         @else
                             {{ hoursBetweenWithReduction($table->start_hour, $table->end_hour, 30) }}h
                         @endif
                    </td>

                    <!-- RUT - Número de identificación del paciente -->
                    <td>{{ $table->patient->id_number }}</td>

                    <!-- TELEFONO -->
                    <td>{{ $table->patient->phone }}</td>

                    <!-- PACIENTE -->
                    <td>{{ $table->patient->first_name }}</td>

                    <!-- CIRUGÍAS -->
                    <td>{{ $table->procedure_name }}</td>

                    <!-- NOMBRE MEDICO (DRES) -->
                    <td>{{ $table->surgeon->full_name }}</td>

                    <!-- ANESTESISTA -->
                    <td>{{ $table->require_anesthetist_staff ? $table->text_anesthetist_staff : '-' }}</td>

                    <!-- ALERGIAS -->
                    <td>{{ $table->allergies ?? '-' }}</td>

                    <!-- OTROS -->
                    <td>{{ $table->observations ?? '-' }}</td>

                    <!-- OTRAS ALERGIAS -->
                    <td>{{ $table->other_allergies ?? '-' }}</td>

                    <!-- TIPO DE HOSPITALIZACIÓN -->
                    <td>{{ $table->room_type ?? '-' }}</td>

                    <!-- NOCHES DE HOSPITALIZACIÓN -->
                    <td>{{ $table->hospitalized_days ?? 0 }}</td>

                    <!-- OTRAS OBSERVACIONES -->
                    <td>{{ $table->other_observations ?? $table->observations ?? '-' }}</td>
                </tr>
            @endforeach
            </tbody>
        </table>
    </div>
</div>
