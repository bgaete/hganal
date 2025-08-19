import React, { useContext, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import FullCalendar, { formatDate } from '@fullcalendar/react';
import { getShortSpanishDayName } from '../../../../helpers/dates';
import BootstrapTheme from '@fullcalendar/bootstrap';
import { useParams } from 'react-router-dom';
import useSchedulePavilionReservationEvents from '../../../../hooks/useSchedulePavilionReservationEvents';

//css
import '@fullcalendar/bootstrap/main.css';
import SweetAlert from 'sweetalert2';
import usePavilionReservation from '../../../../hooks/usePavilionReservation';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

const CalendarPavilion = ({ selectedPavilion }) => {
    const { id } = useParams();
    const viewType = window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek';
    const timeGridDay = useRef();
    const [calendarDate, setCalendarDate] = useState(
        moment().format('YYYY-MM-DD')
    );

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const { getPavilionReservationId, pavilionReservation } =
        usePavilionReservation();

    const {
        cancelEventSchedulePavilionReservation,
        loadingSchedulePavilion,
        addEventSchedulePavilionReservation,
        schedulePavilion,
        setSchedulePavilionIni,
        setSchedulePavilion,
        getSchedulePavilion,
    } = useSchedulePavilionReservationEvents();

    const [cursor, setCursor] = useState(1);

    const [mergedEvents, setMergedEvents] = useState([]);

    useEffect(() => {
        setMergedEvents([...schedulePavilion]);
    }, [schedulePavilion]);

    useEffect(() => {
        getPavilionReservationId(id);
        getSchedulePavilion(id, calendarDate, selectedPavilion).then();
    }, [selectedPavilion, calendarDate]);

    const dayHeaderContent = (args) => {
        const day = moment(args.date).weekday();

        if (day === 1) {
            const first = moment(args.date).format('YYYY-MM-DD');
            if (first !== calendarDate) {
                setCalendarDate(first);
            }
        }

        return (
            getShortSpanishDayName(day) +
            ' ' +
            moment(args.date).locale('es').format('DD-MMM').toUpperCase()
        );
    };

    const selectSlot = (e) => {
        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        const startDateSelection = moment(e.startStr).format(
            'YYYY-MM-DD HH:mm:ss'
        );
        setSchedulePavilionIni(pavilionReservation);

        let hours = Math.abs(
            moment
                .duration(
                    moment(pavilionReservation.start_date).diff(
                        moment(pavilionReservation.end_date)
                    )
                )
                .asHours()
        );
        hours = hours > 24 ? hours - 24 : hours;
        const endDateSelection = moment(e.startStr)
            .add(hours, 'hours')
            .format('YYYY-MM-DD HH:mm:ss');

        const startDateSelectionFormat = moment(e.startStr).format(
            'DD/MM/YYYY HH:mm'
        );
        const endDateSelectionFormat = moment(e.startStr)
            .add(hours, 'hours')
            .format('DD/MM/YYYY HH:mm');

        if (dateNow > startDateSelection) {
            toastr.warning('No puedes asignar una hora que ya ha pasado.');
            return;
        }

        let scheduleAvailable = schedulePavilion.find(
            (schedule) =>
                schedule.groupId === 'available' &&
                moment(schedule.start).isSameOrBefore(startDateSelection) &&
                moment(schedule.end).isSameOrAfter(startDateSelection)
            // && moment(schedule.start).isSameOrBefore(endDateSelection) &&
            // moment(schedule.end).isSameOrAfter(endDateSelection)
        );

        /*if (!scheduleAvailable) {
            toastr.warning(
                'No puedes asignar el horario fuera del horario del pabellón'
            );
            return;
        }*/

        // let scheduleLocked = schedulePavilion.find(
        //     (schedule) =>
        //         (schedule.groupId === 'locked' &&
        //             moment(startDateSelection).isBefore(schedule.start) &&
        //             moment(endDateSelection).isAfter(schedule.start)) ||
        //         (moment(startDateSelection).isBefore(schedule.end) &&
        //             moment(endDateSelection).isAfter(schedule.end))
        // );
        //
        // if (scheduleLocked) {
        //     toastr.warning(
        //         'No puedes asignar la reserva en un rango horario tomado'
        //     );
        //     return;
        // }

        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                '¿Desea agendar desde el ' +
                startDateSelectionFormat +
                ' hasta el ' +
                endDateSelectionFormat +
                '?',
            icon: 'warning',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, agendar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            if (result.value) {
                addEventSchedulePavilionReservation(
                    id,
                    selectedPavilion,
                    startDateSelection,
                    endDateSelection
                ).then(function (response) {
                    getSchedulePavilion(
                        id,
                        calendarDate,
                        selectedPavilion
                    ).then();
                });
            }
        });
    };

    const UnSelectSlot = (e) => {
        let propsEvents = e.event._def.extendedProps;
        if (
            Number(pavilionReservation.id) ===
            Number(propsEvents.reservation_id)
        ) {
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: 'Esta seguro de eliminar este horario.',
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
                    cancelEventSchedulePavilionReservation(
                        propsEvents.reservation_id
                    ).then(function (response) {
                        getSchedulePavilion(
                            id,
                            calendarDate,
                            selectedPavilion
                        ).then();
                    });
                }
            });
        }

        if (propsEvents.typeLock === 'surgeon_schedule') {
            schedulePavilion.forEach((item, index) => {
                if (item.id === e.event.id) {
                    schedulePavilion[index].display = 'background';
                }
            });

            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: '¿Desea desactivar el bloqueo de este horario de medico de bloque?',
                icon: 'warning',
                imageSize: '120x120',
                showCancelButton: true,
                confirmButtonColor: '#92c755',
                cancelButtonColor: '#f22314 ',
                confirmButtonText: 'Si, desactivar!',
                cancelButtonText: 'No, cancelar!',
                reverseButtons: false,
            }).then((result) => {
                if (result.value) {
                    setMergedEvents(schedulePavilion);
                }
            });
        }
    };
    useEffect(() => {
        console.log('I Only run once (When the component gets mounted)');
    }, [schedulePavilion]);

    const handleWeek = (type) => {
        if (type == 'minus' && cursor > 1) {
            setCursor((prev) => prev - 1);
        }

        if (type == 'plus') {
            setCursor((prev) => prev + 1);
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
                dayHeaderContent={dayHeaderContent}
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
                events={mergedEvents}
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
                customButtons={{
                    nextWeek: {
                        text: <i className="fa fa-chevron-right" />,
                        click: function () {
                            timeGridDay.current.getApi().next();
                            handleWeek('plus');
                        },
                    },
                    prevWeek: {
                        text: <i className="fa fa-chevron-left" />,
                        click: function () {
                            timeGridDay.current.getApi().prev();
                            handleWeek('minus');
                        },
                    },
                }}
                headerToolbar={{
                    left: cursor > 1 ? 'prevWeek' : '',
                    center: 'title',
                    right: 'nextWeek',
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
