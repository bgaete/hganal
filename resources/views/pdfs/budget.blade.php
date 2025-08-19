@extends('pdfs.base')
@section('title', isset($template) && $template == 'reservation' ? 'Agendamiento' : 'Presupuesto')
@section('content')
    <div class="row">
        <div class="col-8">
            <img style="width: 200px" src="themes/react/assets/images/logo-dark-full.png" alt="huinganal">
        </div>
        <div class="col-4 text-right float-right">
            <table class="table table-borderless table-padding-0">
                <tr>
                    <td>N° {{ isset($template) && $template == 'reservation' ? 'Agendamiento' : 'Presupuesto' }}:</td>
                    <td style="margin-left: 10px !important;" class="text-left">{{ $budget['id'] }}</td>
                </tr>
                <tr>
                    <td>Fecha:</td>
                    <td style="margin-left: 10px !important;" class="text-left">
                        {{ date('d/m/Y', strtotime($budget['budget_date'])) }}</td>
                </tr>
            </table>
        </div>
    </div>
    <div class="row">
        <div class="col-12 py-4">
            <div class="text-center text-budget">
                {{ isset($template) && $template == 'reservation' ? 'SOLICITUD DE AGENDAMIENTO' : 'PRESUPUESTO' }}
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-12">
            <table class="table table-borderless table-padding-0"  style="font-size: 12px!important;">
                <tbody>
                    <tr>
                        <td colspan="2" class="w-50 bold text-normal">Datos del Paciente</td>
                        <td colspan="2" class="w-50 bold text-normal">Datos del
                            {{ isset($template) && $template == 'reservation' ? 'Agendamiento' : 'Presupuesto' }}</td>
                    </tr>
                    <tr>
                        <td class="w-25 text-normal">Paciente:</td>
                        @php
                            // Separamos el primer nombre en palabras
                            $firstParts = preg_split('/\s+/', trim($budget['patient']['first_name']));
                        @endphp
                        
                        <td class="w-25 text-normal">
                            @if(count($firstParts) === 1)
                            {{-- Si es un solo nombre, lo mostramos con apellidos --}}
                            {{ $budget['patient']['first_name'] }}
                            @if(!empty($budget['patient']['last_name']))
                                {{ ' ' . $budget['patient']['last_name'] }}
                            @endif
                            @if(!empty($budget['patient']['second_last_name']))
                                {{ ' ' . $budget['patient']['second_last_name'] }}
                            @endif
                            @else
                            {{-- Si es nombre compuesto, sólo el first_name --}}
                            {{ $budget['patient']['first_name'] }}
                            @endif
                        </td>
                        <td class="w-25 text-normal">Médico Tratante:</td>
                        <td class="w-25 text-normal">{{ $budget['surgeon']['full_name'] }}</td>
                    </tr>
                    <tr>
                        <td class="w-25 text-normal">RUT:</td>
                        <td class="w-25 text-normal">{{ $budget['patient']['id_number'] }}</td>
                        <td class="w-25 text-normal">RUT Médico:</td>
                        <td class="w-25 text-normal">{{ $budget['surgeon']['id_number'] }}</td>
                    </tr>
                    <tr>
                        <td class="w-25 text-normal">Celular:</td>
                        <td class="w-25 text-normal">{{ $budget['patient']['phone_code'] }} {{ $budget['patient']['phone'] }}</td>
                        <td class="w-25 text-normal">Correo Electrónico:</td>
                        <td class="w-25 text-normal">{{ $budget['patient']['email'] }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="row my-0 py-0">
        <div class="col-12 my-0 py-0">
            <div class="bold">Prestaciones</div>
            <table class="table table-bordered table-padding-0 my-0 py-1">
                <thead>
                    <tr>
                        <th class="bold">Código</th>
                        <th class="bold">Nombre</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($budget['procedures'] as $procedure)
                        <tr>
                            <td>{{ $procedure['code'] }}</td>
                            <td>{{ $procedure['name'] }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>

    @if (!isset($template) || $template != 'reservation')
        <div class="row">
            <div class="col-12">
                <div class="bold">Presupuesto</div>
                <table class="table table-bordered table-padding-0 my-0 py-1">
                    <thead>
                        <tr>
                            <th colspan="2" class="vertical-center bold">Descripción</th>
                            <th class="vertical-center compact-col bold">Cantidad</th>
                            <th class="vertical-center compact-col bold">Valor Unitario</th>
                            <th class="vertical-center compact-col bold">Valor Total</th>
                        </tr>
                    </thead>
                    <tbody>

                        <tr>
                            <td colspan="5">Procedimientos</td>
                        </tr>
                        @foreach ($budget['price']['procedures'] as $procedure)
                            <tr>
                                <td>{{ $procedure['code'] }}</td>
                                <td>{{ $procedure['name'] }}</td>
                                <td class="text-center">1</td>
                                <td class="text-right">${{ number_format((float) $procedure['subtotal'], 0, ',', '.') }}
                                </td>
                                <td class="text-right">
                                    ${{ number_format($procedure['total'], 0, ',', '.') }}</td>
                            </tr>
                        @endforeach
                        <tr>
                            <td colspan="5">Insumos</td>
                        </tr>
                        @foreach ($budget['price']['supplies'] as $procedure)
                            <tr>
                                <td>{{ $procedure['code'] }}</td>
                                <td>{{ $procedure['description'] }}</td>
                                <td class="text-center">{{ $procedure['quantity'] }}</td>
                                <td class="text-right">${{ number_format((float) $procedure['subtotal'], 0, ',', '.') }}
                                </td>
                                <td class="text-right">
                                    ${{ number_format($procedure['total'], 0, ',', '.') }}</td>
                            </tr>
                        @endforeach
                        @if ($budget['require_anesthetist_staff'] == 1)
                            <tr>
                                <td colspan="4">Anestesista</td>
                                <td class="text-right">
                                    ${{ number_format((float) $budget['price']['totals']['total_anesthetist'], 0, ',', '.') }}
                                </td>
                            </tr>
                        @endif

                        @if ($budget['price']['totals']['total_overtime_anesthetist'] != 0)
                            <tr>
                                <td colspan="4">Hora extra anestesista</td>
                                <td class="text-right">
                                    ${{ number_format((float) $budget['price']['totals']['total_overtime_anesthetist'], 0, ',', '.') }}
                                </td>
                            </tr>
                        @endif

                        @if ($budget['price']['totals']['total_extra_time'] != 0)
                            <tr>
                                <td colspan="4">Derecho a pabellón adicional</td>
                                <td class="text-right">
                                    ${{ number_format((float) $budget['price']['totals']['total_extra_time'], 0, ',', '.') }}
                                </td>
                            </tr>
                        @endif
                        @if ($budget['price']['totals']['total_clinical_samples_prices'] !== 0)
                            <tr>
                                <td colspan="4">Muestras Biopsia</td>
                                <td class="text-right">
                                    ${{ number_format((float) $budget['price']['totals']['total_clinical_samples_prices'], 0, ',', '.') }}
                                </td>
                            </tr>
                        @endif

                        @if ($budget['is_hospitalized'] == 1)
                            <tr>
                                <td colspan="2">
                                    {{ $budget['room_type'] == 'SHARED' ? 'Hospitalización con noche (habitación compartida)' : 'Hospitalización con noche (habitación individual)' }}
                                </td>
                                <td class="text-center">
                                    1
                                </td>
                                <td colspan="2">
                                </td>
                            </tr>
                            @if ($budget['price']['totals']['total_extra_night'] !== 0)
                                <tr>
                                    <td colspan="2">
                                        Noches adicionales
                                    </td>
                                    <td class="text-center">{{ $budget['hospitalized_days'] - 1 }}</td>
                                    <td class="text-right">${{ number_format($room->price_extra_night, 0, ',', '.') }}</td>
                                    <td class="text-right">
                                        ${{ number_format($budget['price']['totals']['total_extra_night'], 0, ',', '.') }}
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="5"></td>
                                </tr>
                            @endif
                        @else
                            <tr>
                                <td colspan="5">
                                    Hospitalización ambulatoria
                                </td>
                            </tr>
                        @endif

                        <tr>
                            <td colspan="5"></td>
                        </tr>
                        <tr>
                            <td colspan="4" class="bold">Presupuesto Aproximado</td>
                            <td class="bold text-right">
                                ${{ number_format((float) $budget['price']['totals']['total'], 0, ',', '.') }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div class="row">
            <div class="col-12 pt-3">
                <div class="bold text-disclaimer">Consideraciones:</div>
                <ul style="list-style: none; padding-left: 0; margin-bottom: 5px;">
                    <li class="text-disclaimer">*Este es un valor estimado a pagar por el paciente, puede sufrir
                        modificaciones de acuerdo al plan y no considera cobertura complementaria.</li>
                    <li class="text-disclaimer">*Presentar el siguiente documento en su Institución Previsional para
                        cobertura financiera.</li>
                    <li class="text-disclaimer">*Este presupuesto no incluye, reintervenciones, prótesis, exámenes,
                        biopsias.</li>
                    <li class="text-disclaimer">*Presupuesto válido por 30 días.</li>
                </ul>

                <div class="bold text-disclaimer">Medios de pago:</div>
                <p class="text-disclaimer m-1" style="margin-bottom: 5px;">Para la cancelación de su presupuesto, Clínica
                    Huinganal, ofrece la modalidad de transferencias, depósito
                    bancario o pagos con tarjetas bancarias a través de Webpay.</p>

                <div class="bold text-disclaimer">FINANCIAMIENTO:</div>
                <p class="bold text-disclaimer m-1" style="margin-bottom: 5px;">OPCIÓN DE FINANCIAR EL TOTAL DE SU CIRUGÍA A
                    TRAVÉS DE B21 (REALIZAR SU EVALUACIÓN ONLINE
                    POR MEDIO DEL <a href="https://bit.ly/3Y8Lclt">LINK ADJUNTO</a> O SI LO PREFIERE
                    A TRAVÉS DEL SIGUIENTE CÓDIGO QR).</p>
            </div>
        </div>
        <div class="row mt-3">
            <div class="col-12 text-center">
                <img style="width: 100px;" src="themes/react/assets/images/disclaimer-qr.png" alt="qr">
            </div>
    
        </div>
    @endif

    <div class="row">
        <div class="col-12 py-1">
            <div class="text-center additional-info">https://bit.ly/3Y8Lclt</div>
            <div class="text-center additional-info">Avenida El Rodeo 13.278, Lo Barnechea.</div>
            <div class="text-center additional-info">Alonso de Córdova 3.105, Vitacura.</div>
            <div class="text-center additional-info">Mesa Central: +562 32598300 contacto@clinicahuinganal.cl
                www.clinicahuinganal.cl</div>
        </div>
    </div>

@endsection

@section('styles')
    <style>
        body {
            /*letter-spacing: 0.5px;*/
            font-size: 12px;
            line-height: 12px;
        }

        .table-padding-0 td,
        .table-padding-0 th {
            margin: 0;
            padding: 2px 2px;
            height: 20px;
        }

        th {
            color: white;
            background-color: teal;
        }

        .text-budget {
            font-size: 18px;
            letter-spacing: 0.5px;
        }

        .text-disclaimer {
            font-size: 10px;
            line-height: 1;
            margin-bottom: 2px;
        }

        .additional-info {
            font-size: 12px;
        }

        .text-normal {
            font-size: 14px;
        }


        .compact-col {
            width: 80px;
            text-align: center;
        }

        .vertical-center {
            vertical-align: middle !important;
        }
    </style>
@endsection
