@php
    $gray = '#C0C0C0';
    $green = '#E2EEDA';
    $greenDark = '#C4D79B';
@endphp

<html lang="es">
<table>
    <thead>
    <tr>
        @foreach($table_headers as $title)
            <th style="padding: 2px; background: {{ $gray }}">{{ $title }}</th>
        @endforeach
    </tr>
    </thead>
    <tbody>

    @foreach($surgical_tables as $key => $pavilion)
        <tr>
            <td class="bold" style="padding: 2px; background: {{ $green }}" colspan="{{ $total_headers }}">
                PABELLÓN {{ $key }}</td>
        </tr>

        @forelse($pavilion as $item)
            <tr>
                <td>{{$item['date']}}</td>
                <td>{{$item['time']}}</td>
                <td>{{$item['surgery_type']}}</td>
                <td>{{$item['room_name']}}</td>
                <td>{{$item['time_box']}}</td>
                <td>{{$item['patient_id_number']}}</td>
                <td>{{$item['patient_phone']}}</td>
                <td>{{$item['patient_full_name']}}</td>
                <td>
                    @foreach($item['procedures'] as $index => $procedure)
                        {{ $procedure['name'] . (($index + 1) == count($item['procedures']) ? '' : ' + ') }}
                    @endforeach
                </td>
                <td>{{$item['surgeon_full_name']}}</td>
                <td>{{$item['anesthetist_full_name']}}</td>
                <td>{{$item['allergies']}}</td>
                <td>{{$item['box']}}</td>
                <td>{{$item['observations']}}</td>
            </tr>
        @empty
            <tr>
                <td colspan="{{$total_headers}}">Nada Agendado</td>
            </tr>
        @endforelse
    @endforeach
    </tbody>
</table>
</html>
