
<html lang="es">
<table>
    <thead>
    <tr>
        @foreach(['type', 'ticket_closed', 'ticket_open', 'ticket_late', 'ticket_remote'] as $title)
            <th>{{ $title }}</th>
        @endforeach
    </tr>
    </thead>
    <tbody>
    @foreach([1,2,3,4,5] as $t)
        <tr>
            @foreach(['type', 'ticket_closed', 'ticket_open', 'ticket_late', 'ticket_remote'] as $title)
                <td>{{ rand(10, 99999) }}</td>
            @endforeach
        </tr>
    @endforeach
    </tbody>
</table>
</html>
