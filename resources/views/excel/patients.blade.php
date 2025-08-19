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
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Dirección</th>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Teléfono</th>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Nombre Contacto</th>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Teléfono Contacto</th>
                <th style="height:30px; font-weight: bold; background-color:{{$header}}; text-color:{{$text_header}};">Fecha Nacimiento</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($response['data'] as $data)
                <tr>
                    <td style="height:30px;">{{$data['id_number']}}</td>
                    <td style="height:30px;">{{$data['first_name']}}</td>
                    <td style="height:30px;">{{$data['email']}}</td>
                    <td style="height:30px;">{{$data['address']}}</td>
                    <td style="height:30px;">{{$data['phone_code']}}{{$data['phone']}}</td>
                    <td style="height:30px;">{{$data['contact_name']}}</td>
                    <td style="height:30px;">{{$data['contact_phone_code']}}{{$data['contact_phone']}}</td>
                    <td style="height:30px;">{{$data['birthdate']}}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</html>
