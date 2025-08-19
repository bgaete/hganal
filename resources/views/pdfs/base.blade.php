<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Huinganal</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.0/css/bootstrap.min.css">

    <style>
        @font-face {
            font-family: 'RobotoCondensed-Regular';
            src: url({{ storage_path('fonts/Roboto_Condensed/RobotoCondensed-Regular.ttf') }}) format("truetype");
        }

        @font-face {
            font-family: 'RobotoCondensed-Bold';
            src: url({{ storage_path('fonts/Roboto_Condensed/RobotoCondensed-Bold.ttf') }}) format("truetype");
        }

        @font-face {
            font-family: 'Avenir-Medium';
            src: url({{ storage_path('fonts/Avenir/Avenir-Medium.ttf') }}) format("truetype");
        }

        @font-face {
            font-family: 'Avenir-Black';
            src: url({{ storage_path('fonts/Avenir/Avenir-Black.ttf') }}) format("truetype");
        }

        html, body {
            font-family: 'Avenir-Medium', sans-serif;
        }

        .bold {
            font-family: 'Avenir-Black', sans-serif;
        }

        .type-email {
            width: 100%;
            max-width: 700px;
            margin: auto;
        }
    </style>
    @yield('styles')
</head>
<body>
<div class="{{ $type == 'email' ? 'd-flex': '' }}">
    <div class="type-{{$type}}">
        @yield('content')
    </div>
</div>
