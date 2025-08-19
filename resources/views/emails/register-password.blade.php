@extends('emails.base')
@section('header', $title)
@section('content')

    <div>
        <p>
            Hola, <b>{{ $full_name }}</b>
        </p>
        <p>
            Le damos la bienvenida a Clinica Huinganal, para acceder porfavor ingrese con la siguiente clave provisoria
        </p>
        <p>
            <b>Clave: </b> {{ $password }}
        </p>
        <p>
            Si usted no ha solicitado una cuenta por favor no tener en cuenta este email.
        </p>
    </div>



@endsection
