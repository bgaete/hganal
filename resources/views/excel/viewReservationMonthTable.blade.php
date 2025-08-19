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
            <th style="padding: 2px; background: {{ $gray }}" colspan="4">{{ $title }}</th>
        @endforeach
    </tr>
    </thead>
    <tbody>    @foreach (json_decode($calendar) as $week)
        <tr>
            @foreach ($week as $day)

                <td colspan="4">{{(new Carbon\Carbon($day))->isoFormat('D')}}</td>

            @endforeach
        </tr>
        <tr>
            @foreach ($week as $day)
            <td style="padding: 2px; background: {{ $green }}" >P1</td>
            <td style="padding: 2px; background: {{ $green }}" >P2</td>
            <td style="padding: 2px; background: {{ $green }}" >P3</td>
            <td style="padding: 2px; background: {{ $green }}" >P4</td>
            @endforeach
        </tr>
        <tr>
            @foreach ($week as $day)
                @php
                    $date = array_filter($reservation_month , function ($value) use($day) {
                    return (strcmp((string)$value->day,(new Carbon\Carbon($day))->isoFormat('D')) === 0);

                });
                @endphp

                @if(!empty($date))
                    @foreach(reset($date)->reservation as $pavilion)
                        @if($pavilion['pavilion']['id']==1)
                            <td>{{substr($pavilion['surgeon']['first_name'],0,1).substr($pavilion['surgeon']['last_name'],0,1)}}</td>
                            <td></td>
                            <td></td>
                            <td></td>
                        @endif
                        @if($pavilion['pavilion']['id']==2)
                                <td></td>
                                <td>{{substr($pavilion['surgeon']['first_name'],0,1).substr($pavilion['surgeon']['last_name'],0,1)}}</td>
                                <td></td>
                                <td></td>
                        @endif
                        @if($pavilion['pavilion']['id']==3)
                                <td></td>
                                <td></td>
                                <td>{{substr($pavilion['surgeon']['first_name'],0,1).substr($pavilion['surgeon']['last_name'],0,1)}}</td>
                                <td></td>
                        @endif
                        @if($pavilion['pavilion']['id']==4)
                                <td></td>
                                <td></td>
                                <td></td>
                                <td>{{substr($pavilion['surgeon']['first_name'],0,1).substr($pavilion['surgeon']['last_name'],0,1)}}</td>
                        @endif
                    @endforeach
                @else
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                @endif
                @php

                @endphp
            @endforeach

        </tr>
    @endforeach
    </tbody>

</table>
</html>
