@php
    $header = '#eff2f7';
    $text_header = '#495057';
@endphp

<html lang="es">
    <table>
        <thead>
            <tr>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Identificación</th>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Nombre Completo</th>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Email</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($response['data'] as $data)
                <tr>
                    <td style="height:30px;">{{$data['id_number']}}</td>
                    <td style="height:30px;">{{$data['full_name']}}</td>
                    <td style="height:30px;">{{$data['email']}}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</html>
