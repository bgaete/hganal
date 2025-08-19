import React, { useContext, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { getShortSpanishDayName } from '../../../../helpers/dates';
import BootstrapTheme from '@fullcalendar/bootstrap';
import { useParams } from 'react-router-dom';
import useSchedulePavilionReservationEvents from '../../../../hooks/useSchedulePavilionReservationEvents';

//css
import '@fullcalendar/bootstrap/main.css';
import SweetAlert from 'sweetalert2';
import usePavilionReservation from '../../../../hooks/usePavilionReservation';

const CalendarPavilion = ({ selectedPavilion }) => {
    const viewType = window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek';
    const timeGridDay = useRef();
    const [calendarDate, setCalendarDate] = useState(
        moment().format('YYYY-MM-DD')
    );

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const {
        cancelEventSchedulePavilionReservation,
        addEventSchedulePavilionReservation,
        schedulePavilion,
        setSchedulePavilionIni,
        getSchedulePavilion,
    } = useSchedulePavilionReservationEvents();

    const [cursor, setCursor] = useState(1);

    const [mergedEvents, setMergedEvents] = useState([]);

    useEffect(() => {
        setMergedEvents([...schedulePavilion]);
    }, [schedulePavilion]);

    useEffect(() => {
        getSchedulePavilion(-1, calendarDate, selectedPavilion).then();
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

    const selectSlot = (e) => {};

    const UnSelectSlot = (e) => {};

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
