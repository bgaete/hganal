<!doctype html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet">
    <title>Huingaanal</title>

    <style>
        body,
        html,
        h1,
        h2,
        h3,
        h4,
        h5,
        h6,
        a {
            color: #3B3B3B;
            font-family: 'Heebo', sans-serif;
        }

        .text-primary {
            color: #00BBB7 !important
        }

        a.text-primary:focus, a.text-primary:hover {
            color: #00BBB7 !important
        }

        .text-secondary {
            color: #014272 !important
        }

        a.text-secondary:focus, a.text-secondary:hover {
            color: #001626 !important
        }

        .bg-primary {
            background-color: #00BBB7 !important
        }

        a.bg-primary:focus, a.bg-primary:hover, button.bg-primary:focus, button.bg-primary:hover {
            background-color: #00BBB7 !important
        }

        .bg-secondary {
            background-color: #014272 !important
        }

        a.bg-secondary:focus, a.bg-secondary:hover, button.bg-secondary:focus, button.bg-secondary:hover {
            background-color: #01253f !important
        }

        body {
            /*min-width: 500px !important;*/
            display: flex;
            font-size: 13px;
        }

        .text-center {
            text-align: center;
        }

        .mb-2 {
            margin-bottom: .5rem !important;
        }

        .container {
            width: 100% !important;
            max-width: 500px;
            margin: auto;
        }

        .card {
            border-radius: 10px;
            overflow: hidden;
            background: #ffffff;
            margin-top: 20px;
        }

        .card-header {
            padding: 25px 15px;
            text-align: center;

        }

        .card-body {
            /*padding: 15px 25px;*/
        }

        hr {
            color: f5f5f5;
        }

        .content {
            padding: 15px 25px;
        }

        .card-footer {
            background-color: #011321;
            padding: 25px 15px;
        }

        h1, h2, h3 {
            font-size: 18px;
        }

        p {
            font-size: 13px;
        }

        .title {
            font-size: 16px;
            color: #014272;
            font-weight: bold;
        }

        .bold {
            font-weight: bold;
        }

        table {
            width: 100%;
            border: 1px solid #f5f5f5;
            border-collapse: collapse;
        }

        th, td {
            border: 1px solid #f5f5f5;
            padding: 5px 10px;
            vertical-align: middle;
        }
    </style>
</head>
<body style="width:100%;background:#f5f5f5;overflow-x: hidden;">
<div class="container">
    <div class="card">
        <div class="card-header bg-primary">
            <img style="width: 55%" src="{{ asset('images/logo-light-full.png') }}" alt="Clínica Huinganal"/>
        </div>
        <div class="card-body">
            @if(trim($__env->yieldContent('header')))
                <h2 class="text-secondary text-center">@yield('header')</h2>
                <div style="border-bottom:1px solid #f5f5f5"></div>
            @endif
            <div class="content">
                @yield('content')
            </div>
            <div style="border-bottom:1px solid #f5f5f5"></div>
            <div style="padding: 10px; text-align: center; font-size: 11px;">
                Este mensaje ha sido enviado automáticamente y no necesita ser respondido.
            </div>
        </div>
    </div>

</div>
</body>
</html>
