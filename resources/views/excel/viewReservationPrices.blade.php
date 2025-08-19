@php
    $gray = '#C0C0C0';
    $green = '#E2EEDA';
    $greenDark = '#C4D79B';
@endphp

<html lang="es">
<table>
    <thead>
    <tr>
        <th style="padding: 2px; background: {{ $green }}">ID</th>
        <th style="padding: 2px; background: {{ $green }}">Fecha Presupuesto</th>
        <th style="padding: 2px; background: {{ $green }}">Total</th>
        <th style="padding: 2px; background: {{ $green }}">Procedimientos</th>
        <th style="padding: 2px; background: {{ $green }}">RUT</th>
        <th style="padding: 2px; background: {{ $green }}">Paciente</th>
        <th style="padding: 2px; background: {{ $green }}">Hospitalización</th>
        <th style="padding: 2px; background: {{ $green }}">Tipo Hospitalización</th>
        <th style="padding: 2px; background: {{ $green }}">Cant.Noches</th>
        <th style="padding: 2px; background: {{ $green }}">Suministros</th>
        <th style="padding: 2px; background: {{ $green }}">Cant. Biopsias</th>
        <th style="padding: 2px; background: {{ $green }}">Cirujano</th>
        
    </tr>
    </thead>
    <tbody>
        @foreach ($reservations as $reservation)
            <tr>
                <td style="padding: 2px;">{{ $reservation['id'] }}</td>
                <td style="padding: 2px;">{{ $reservation['date'] }}</td>
                <td style="padding: 2px;">{{ $reservation['total'] }}</td>
                <td style="padding: 2px;">{{ $reservation['procedure'] }}</td>
                <td style="padding: 2px;">{{ $reservation['rut'] }}</td>
                <td style="padding: 2px;">{{ $reservation['patient'] }}</td>
                <td style="padding: 2px;">{{ $reservation['is_hospitalized'] }}</td>
                <td style="padding: 2px;">{{ $reservation['room_type'] }}</td>
                <td style="padding: 2px;">{{ $reservation['hospitalized_days'] }}</td>
                <td style="padding: 2px;">{{ $reservation['supplies'] }}</td>
                <td style="padding: 2px;">{{ $reservation['biopsies'] }}</td>
                <td style="padding: 2px;">{{ $reservation['surgeon'] }}</td>
            </tr>
        @endforeach
    </tbody>

</table>
</html>
