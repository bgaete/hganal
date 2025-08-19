@extends('emails.base')
@section('header', $title)
@section('content')

    <div>
        <p>
            Hola, <b>{{ $auth->full_name }}</b>
        </p>
        <p>
            Se ha solicitado recuperar la contraseña. Si has solicitado esta operación por favor ingresa en el siguiente
            <a href="{{ env('APP_URL') .'/recovery-password/'. $auth->recovery_token }}">link</a>
        </p>
        <p>
            Si usted no ha solicitado la recuperación de contraseña por favor no tener en cuenta este email.
        </p>
    </div>



@endsection
