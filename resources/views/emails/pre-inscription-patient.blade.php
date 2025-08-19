@extends('emails.base')
@section('header', $title)
@section('content')
    <div>
        <p>
            Hola, <b>{{ $full_name }}</b>
        </p>
        <p>
            Tiene una operación el día {{ $date_operation->format('d/m/Y') }} a las {{ $date_operation->format('H:i') }},
            por lo que le pedimos que rellene el siguiente formulario para poder preparar su intervención en el siguiente
            <a href="{{ $url }}">link</a>
        </p>
        <p>
            Si usted no tiene una operación agendada por favor no tener en cuenta este email.
        </p>
    </div>
@endsection
