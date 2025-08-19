import React, { useContext, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { getShortSpanishDayName } from '../../../../../helpers/dates';
import BootstrapTheme from '@fullcalendar/bootstrap';
import useScheduleEvents from '../../../../../hooks/useScheduleEvents';

//css
import '@fullcalendar/bootstrap/main.css';
import SweetAlert from 'sweetalert2';
import usePavilionScheduleEvents from '../../../../../hooks/usePavilionScheduleEvents';
import { AuthContext } from '../../../../../context/AuthContext';

const CalendarPavilion = ({ pavilionId }) => {
    const { auth } = useContext(AuthContext);
    const can = (permission) =>
        !!(auth.permissions || []).find((element) => element === permission);

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const viewType = window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek';
    const timeGridDay = useRef();
    const {
        addEventSchedulePavilion,
        deleteEventSchedulePavilion,
        loadingSchedulePavilion,
        schedulePavilion,
        getSchedulePavilion,
    } = usePavilionScheduleEvents();

    useEffect(() => {
        getSchedulePavilion(pavilionId).then();
    }, [pavilionId]);

    const selectSlot = (e) => {
        if (can('admin.schedule-pavilion.store')) {
            const startDateSelection = moment(e.startStr).format(
                'YYYY-MM-DD HH:mm:ss'
            );
            const endDateSelection = moment(e.endStr).format(
                'YYYY-MM-DD HH:mm:ss'
            );

            let scheduleLocked = schedulePavilion.find(
                (schedule) =>
                    (schedule.groupId === 'locked' &&
                        moment(startDateSelection).isBefore(schedule.start) &&
                        moment(endDateSelection).isAfter(schedule.start)) ||
                    (moment(startDateSelection).isBefore(schedule.end) &&
                        moment(endDateSelection).isAfter(schedule.end))
            );

            if (scheduleLocked) {
                toastr.warning(
                    'No puedes asignar el horario si durante el rango horario ya hay un horario tomado'
                );
                return;
            }

            addEventSchedulePavilion(
                pavilionId,
                startDateSelection,
                endDateSelection
            ).then(function (response) {
                getSchedulePavilion(pavilionId);
            });
        } else {
            toastr.warning('Se requiere permisos para hacer cambios.');
        }
    };

    const UnSelectSlot = (e) => {
        let propsEvents = e.event._def.extendedProps;
        if (can('admin.schedule-pavilion.delete')) {
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: 'Esta seguro de eliminar este horario pabellón.',
                icon: 'warning',
                imageSize: '120x120',
                showCancelButton: true,
                confirmButtonColor: '#92c755',
                cancelButtonColor: '#f22314 ',
                confirmButtonText: 'Si, eliminar!',
                cancelButtonText: 'No, cancelar!',
                reverseButtons: false,
            }).then((result) => {
                if (result.value) {
                    deleteEventSchedulePavilion(
                        propsEvents.pavilion_schedule_id
                    ).then(function (response) {
                        getSchedulePavilion(pavilionId);
                    });
                }
            });
        } else {
            toastr.warning('Se requiere permisos para hacer cambios.');
        }
    };

    const handleDateChange = (data) => {
        const dayOfWeek = moment(data.start).day();

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            setSlotMinTime('09:00:00');
            setSlotMaxTime('20:00:00');
        } else {
            setSlotMinTime('08:00:00');
            setSlotMaxTime('20:00:00');
        }
    };

    return (
        <>
            <FullCalendar
                datesSet={handleDateChange}
                headerToolbar={false}
                ref={timeGridDay}
                plugins={[BootstrapTheme, timeGridPlugin, interactionPlugin]}
                initialView={viewType}
                viewClassNames="agendaWeek"
                handleWindowResize={true}
                themeSystem="bootstrap"
                height="calc(100vh - 460px)"
                expandRows={true}
                slotMinTime={slotMinTime}
                slotMaxTime={slotMaxTime}
                select={selectSlot}
                eventClick={UnSelectSlot}
                events={schedulePavilion}
                eventOverlap={(stillEvent, movingEvent) => {
                    return stillEvent.allDay && movingEvent.allDay;
                }}
                eventTimeFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    meridiem: false,
                }}
                slotLabelFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                }}
                locale={'es'}
                firstDay={1}
                allDaySlot={false}
                selectable={true}
                slotDuration="00:30:00"
                slotEventOverlap={false}
                // eventContent={(arg) => eventContent(arg)}
            />
            {/*}*/}
        </>
    );
};

export default CalendarPavilion;
