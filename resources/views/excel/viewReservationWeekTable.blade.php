@php
    $gray = '#C0C0C0';
    $green = '#E2EEDA';
    $greenDark = '#C4D79B';
@endphp

<html lang="es">
<table>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="4">{{ 'LUNES' }}</th>
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['lunes'] as $item)
            <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                    @if($item->pavilion_name == 'PAB-02')
                        <th></th>
                        <th>
                            <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                            <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                            <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                        </th>
                        <th></th>
                        <th></th>
                    @endif
                    @if($item->pavilion_name == 'PAB-03')
                        <th></th>
                        <th></th>
                        <th>
                            <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                            <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                            <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                        </th>
                        <th></th>
                    @endif
                    @if($item->pavilion_name == 'PAB-04')
                        <th></th>
                        <th></th>
                        <th></th>
                        <th>
                            <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                            <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                            <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                        </th>
                    @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>
    </tbody>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="4">{{ 'MARTES' }}</th>
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['martes'] as $item)
            <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-02')
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-03')
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-04')
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>
    </tbody>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="4">{{ 'MIERCOLES' }}</th>
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['miercoles'] as $item)

            <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-02')
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-03')
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-04')
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>

    </tbody>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="{{4}}">{{ 'JUEVES' }}</th>
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['jueves'] as $item)
            <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-02')
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-03')
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-04')
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>
    </tbody>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="{{4}}">{{ 'VIERNES' }}</th>tucson
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['viernes'] as $item)
                <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-02')
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-03')
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-04')
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>
    </tbody>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="{{4}}">{{ 'SABADO' }}</th>
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['sabado'] as $item)
            <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-02')
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-03')
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-04')
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>
    </tbody>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $green }}" colspan="{{4}}">{{ 'DOMINGO' }}</th>
        </tr>
    </thead>
    <thead>
        <tr>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-1' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-2' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-3' }}</th>
            <th style="padding: 2px; background: {{ $gray }}">{{ 'PAB-4' }}</th>
        </tr>
        @if(!@empty($pavilion))
            @foreach($pavilion['domingo'] as $item)
                <tr>
                @if($item->pavilion_name == 'PAB-01')
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-02')
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-03')
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                    <th></th>
                @endif
                @if($item->pavilion_name == 'PAB-04')
                    <th></th>
                    <th></th>
                    <th></th>
                    <th>
                        <p>{{$item->surgeon->first_name.' '.$item->surgeon->last_name}}</p>
                        <p>{{$item->surgeon->phone_code.' '.$item->surgeon->phone}}</p>
                        <p>{{$item->start_hour.' - '.$item->end_hour}}</p>
                    </th>
                @endif

            </tr>
            @endforeach
        @endif
    </thead>
    <tbody>

    </tbody>
    <tbody>
    </tbody>

</table>
</html>
