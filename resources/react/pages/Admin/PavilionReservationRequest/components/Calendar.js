import React, { useContext, useEffect, useRef, useState } from 'react';

import moment from 'moment';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { getShortSpanishDayName } from '../../../../helpers/dates';
import BootstrapTheme from '@fullcalendar/bootstrap';

//css
import '@fullcalendar/bootstrap/main.css';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';
import { AuthContext } from '../../../../context/AuthContext';

const Calendar = () => {
    const viewType = window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek';
    const timeGridDay = useRef();

    const {
        scheduleEvents,
        getTotalTimeSurgeon,
        selectedSurgeon,
        selectedEvent,
        setSelectedEvent,
        calendarDate,
        setCalendarDate,
        getScheduleEvents,
        setSelectedPavilion,
        getTotalHoursSelectedProcedures,
    } = useContext(PavilionReservationRequestContext);

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const [mergedEvents, setMergedEvents] = useState([]);
    const [cursor, setCursor] = useState(1);
    const [currentWeekStart, setCurrentWeekStart] = useState(null);

    useEffect(() => {
        setMergedEvents([...scheduleEvents]);
    }, [scheduleEvents]);

    useEffect(() => {
        if (selectedEvent) {
            setMergedEvents([...scheduleEvents, selectedEvent]);
        } else {
            setMergedEvents([...scheduleEvents]);
        }
    }, [selectedEvent]);

    // Reset cursor when surgeon changes (pavilion change)
    useEffect(() => {
        if (selectedSurgeon) {
            setCursor(1);
            setCurrentWeekStart(null);
        }
    }, [selectedSurgeon]);

    const dayHeaderContent = (args) => {
        const day = moment(args.date).weekday();

        if (day === 1) {
            const first = moment(args.date).format('YYYY-MM-DD');

            // Update current week start for navigation tracking
            setCurrentWeekStart(first);

            if (first !== calendarDate) {
                setCalendarDate(first);
                getScheduleEvents(
                    selectedSurgeon.id,
                    moment(args.date).format('YYYY-MM-DD')
                );
            }
        }

        return (
            getShortSpanishDayName(day) +
            ' ' +
            moment(args.date).locale('es').format('DD-MMM').toUpperCase()
        );
    };

    const checkForOverlap = (startTime, endTime, events) => {
        const blockedEvents = events.filter(event =>
            event.color !== '#00BBB7' &&
            !event.isSurgeonBlock
        );

        return blockedEvents.some(event =>
            moment(startTime).isBefore(moment(event.end)) &&
            moment(endTime).isAfter(moment(event.start))
        );
    };

    const selectSlot = (e) => {
        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        const selectedDate = moment(e.startStr).format('YYYY-MM-DD HH:mm:ss');

        let blockSelect = scheduleEvents.find(
            (block) =>
                moment(block.start).isSameOrBefore(selectedDate) &&
                moment(block.end).isSameOrAfter(selectedDate) &&
                block.isSurgeonBlock === true
        );

        if (!blockSelect) {
            toastr.warning(
                'No puedes asignar el procedimiento fuera de tu horario designado'
            );
            return;
        }

        if (dateNow < selectedDate) {
            const { hours, minutes } = getTotalTimeSurgeon();

            console.log(' getTotalTimeSurgeon : ', hours);

            let endDate = moment(selectedDate)
                .add(hours, 'hours')
                .add(minutes, 'minutes')
                .format('YYYY-MM-DD HH:mm:ss');

            endDate = moment(endDate)
                .add(30, 'minutes')
                .format('YYYY-MM-DD HH:mm:ss');

            // Check if procedure fits within surgeon's block
            if (
                !moment(blockSelect.start).isSameOrBefore(endDate) ||
                !moment(blockSelect.end).isSameOrAfter(endDate)
            ) {
                toastr.warning(
                    'Tu procedimiento termina después de tu bloque designado'
                );
                return;
            }

            // Check if the selected time range overlaps with any blocked events
            if (checkForOverlap(selectedDate, endDate, scheduleEvents)) {
                toastr.warning('Este horario ya está reservado o bloqueado.');
                return;
            }

            // If we've passed all checks, this slot is valid
            setSelectedPavilion(blockSelect.pavilion_id);
            const slot = {
                id: Math.floor(Math.random() * 1000000001),
                title: 'Reservar este bloque',
                start: selectedDate,
                end: endDate,
                textColor: 'black',
                color: '#00BBB7',
            };
            setSelectedEvent(slot);
        } else {
            toastr.warning('No puedes asignar una hora que ya ha pasado.');
        }
    };

    const UnSelectSlot = (e) => {
        setSelectedEvent(null);
    };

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

    // Custom navigation handlers
    const handleNextWeek = () => {
        timeGridDay.current.getApi().next();
        handleWeek('plus');
    };

    const handlePrevWeek = () => {
        timeGridDay.current.getApi().prev();
        handleWeek('minus');
    };

    // Determine if prev button should be shown
    const shouldShowPrevButton = () => {
        if (!currentWeekStart) return cursor > 1;

        const currentWeek = moment(currentWeekStart);
        const thisWeek = moment().startOf('isoWeek');

        return currentWeek.isAfter(thisWeek) || cursor > 1;
    };

    return (
        <FullCalendar
            datesSet={handleDateChange}
            dayHeaderContent={dayHeaderContent}
            ref={timeGridDay}
            plugins={[BootstrapTheme, timeGridPlugin, interactionPlugin]}
            initialView={viewType}
            viewClassNames="timeGridDay"
            handleWindowResize={true}
            themeSystem="bootstrap"
            height="calc(100vh - 460px)"
            expandRows={true}
            slotMinTime={slotMinTime}
            slotMaxTime={slotMaxTime}
            viewRender={(view, element) => {
                console.log('view', view);
                console.log('element', element);
            }}
            customButtons={{
                nextWeek: {
                    text: <i className="fa fa-chevron-right" />,
                    click: handleNextWeek,
                },
                prevWeek: {
                    text: <i className="fa fa-chevron-left" />,
                    click: handlePrevWeek,
                },
            }}
            headerToolbar={{
                left: shouldShowPrevButton() ? 'prevWeek' : '',
                center: 'title',
                right: 'nextWeek',
            }}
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
            nowIndicator={true}
            locale={'es'}
            firstDay={1}
            allDaySlot={false}
            selectable={true}
            slotDuration="00:30:00"
            slotEventOverlap={false}
            // eventContent={(arg) => eventContent(arg)}
        />
    );
};

export default Calendar;
