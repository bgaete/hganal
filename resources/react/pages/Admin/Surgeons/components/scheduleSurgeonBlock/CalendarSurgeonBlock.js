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

const CalendarSurgeonBlock = ({ selectedPavilion, surgeon_id }) => {
    const viewType = window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek';
    const timeGridDay = useRef();
    const {
        addEventScheduleSurgeonBlock,
        deleteEventScheduleSurgeonBlock,
        loadingScheduleSurgeonBlock,
        scheduleSurgeonBlock,
        getScheduleSurgeonBlock,
    } = useScheduleEvents();

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    useEffect(() => {
        getScheduleSurgeonBlock(surgeon_id, selectedPavilion).then();
    }, [selectedPavilion]);
    useEffect(() => {}, [scheduleSurgeonBlock]);

    // const dayHeaderContent = (args) => {
    //     const day = moment(args.date).weekday();
    //
    //     if (day === 1) {
    //         const first = moment(args.date).format('YYYY-MM-DD');
    //         if (first !== calendarDate) {
    //             setCalendarDate(first);
    //             getScheduleEvents(
    //                 surgeon_id,
    //                 moment(args.date).format('YYYY-MM-DD')
    //             );
    //         }
    //     }
    //
    //     return (
    //         getShortSpanishDayName(day) +
    //         ' ' +
    //         moment(args.date).locale('es').format('DD-MMM').toUpperCase()
    //     );
    // };

    const selectSlot = (e) => {
        const startDateSelection = moment(e.startStr).format(
            'YYYY-MM-DD HH:mm:ss'
        );
        const endDateSelection = moment(e.endStr).format('YYYY-MM-DD HH:mm:ss');

        let scheduleAvailable = scheduleSurgeonBlock.find(
            (schedule) =>
                schedule.groupId === 'available' &&
                moment(schedule.start).isSameOrBefore(startDateSelection) &&
                moment(schedule.end).isSameOrAfter(startDateSelection) &&
                moment(schedule.start).isSameOrBefore(endDateSelection) &&
                moment(schedule.end).isSameOrAfter(endDateSelection)
        );

        if (!scheduleAvailable) {
            toastr.warning(
                'No puedes asignar el horario fuera del horario del pabellón'
            );
            return;
        }

        let scheduleLocked = scheduleSurgeonBlock.find(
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

        addEventScheduleSurgeonBlock(
            surgeon_id,
            selectedPavilion,
            startDateSelection,
            endDateSelection
        ).then(function (response) {
            getScheduleSurgeonBlock(surgeon_id, selectedPavilion);
        });
    };

    const UnSelectSlot = (e) => {
        let propsEvents = e.event._def.extendedProps;
        if (Number(surgeon_id) === Number(propsEvents.surgeon_id)) {
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: 'Esta seguro de eliminar este horario de medico de bloque.',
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
                    deleteEventScheduleSurgeonBlock(propsEvents.block_id).then(
                        function (response) {
                            getScheduleSurgeonBlock(
                                surgeon_id,
                                selectedPavilion
                            );
                        }
                    );
                }
            });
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
            {/*{ loadingScheduleSurgeonBlock ? <LazyLoading height={200}/> :*/}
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
                select={selectSlot}
                eventClick={UnSelectSlot}
                events={scheduleSurgeonBlock}
                expandRows={true}
                slotMinTime={slotMinTime}
                slotMaxTime={slotMaxTime}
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

export default CalendarSurgeonBlock;
