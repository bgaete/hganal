import React, { useContext, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import FullCalendar from '@fullcalendar/react';
import resourceTimeGridPlugin from '@fullcalendar/resource-timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { getShortSpanishDayName } from '../../../../helpers/dates';
import BootstrapTheme from '@fullcalendar/bootstrap';
//css
import '@fullcalendar/bootstrap/main.css';
import usePavilionReservation from '../../../../hooks/usePavilionReservation';
import toastr from 'toastr';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import { AuthContext } from '../../../../context/AuthContext';
import useClinic from '../../../../hooks/useClinic';

const CalendarPavilion = ({ pavilions, date }) => {
    const KEY = '0771805225-fcs-1661543562';

    const { auth } = React.useContext(AuthContext);

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const timeGridDay = useRef();

    const [calendarDate, setCalendarDate] = useState(
        moment(date).format('YYYY-MM-DD')
    );
    const [pavilionsSchedules, setPavilionsSchedules] = useState([]);

    const { getSchedulePavilionData } = usePavilionReservation();
    const { clinics, getClinics, fetchPavilions } = useClinic();

    const {
        selectedEvent,
        setSelectedEvent,
        getTotalTimeSurgeon,
        setSelectedPavilion,
    } = useContext(PavilionReservationContext);

    const [mergedEvents, setMergedEvents] = useState([]);
    const [selectedClinicId, setSelectedClinicId] = useState(null);
    const [resources, setResources] = useState([]);
    const [reservation, setReservation] = useState([]);

    // Cargar clínicas - ejecuta solo una vez al montar
    useEffect(() => {
        const loadClinicData = async () => {
            try {
                // Solo carga clínicas si aún no están cargadas
                if (clinics.length === 0) {
                    await getClinics();
                }
            } catch (error) {
                console.error('Error loading clinic data:', error);
                toastr.error(
                    'Error al cargar las clínicas. Por favor, intente nuevamente.'
                );
            }
        };

        loadClinicData();
    }, []); // Dependencia vacía: se ejecuta solo al montar

    // Establecer clínica preferida o la primera disponible
    useEffect(() => {
        // Solo asigna si tenemos clínicas y no hay ninguna seleccionada
        if (clinics.length > 0 && selectedClinicId === null) {
            const preferredClinic = clinics.find(clinic => clinic.is_preferred);
            if (preferredClinic) {
                setSelectedClinicId(preferredClinic.id);
            } else {
                setSelectedClinicId(clinics[0].id);
            }
        }
    }, [clinics]); // Solo se ejecuta cuando cambian las clínicas

    // Cargar pabellones cuando cambia la clínica
    useEffect(() => {
        if (selectedClinicId) {
            const loadPavilions = async () => {
                try {
                    const pavilions = await fetchPavilions(selectedClinicId);
                    const clinicResources = pavilions.map((pavilion, index) => ({
                        id: pavilion.id,
                        title: typeof pavilion.code === 'string' 
                            ? pavilion.code 
                            : pavilion.code?.toString() || `PAB-${index + 1}`,
                        eventOverlap: true,
                        eventAllow: () => true,
                    }));
                    setResources(clinicResources);
                } catch (error) {
                    console.error('Error loading pavilions:', error);
                    toastr.error(
                        'Error al cargar los pabellones. Intente nuevamente.'
                    );
                    setResources([]);
                }
            };
            loadPavilions();
        } else {
            setResources([]);
        }
    }, [selectedClinicId, fetchPavilions]);

    useEffect(() => {
        if (date && timeGridDay) {
            const formattedDate = moment(date).format('YYYY-MM-DD');
            setCalendarDate(formattedDate);
            timeGridDay.current.getApi().gotoDate(formattedDate);
        }
    }, [date, timeGridDay]);

    useEffect(() => {
        if (resources.length > 0 && calendarDate) {
            const fetchPavilionSchedules = async () => {
                const pavilionsIds = resources.map((resource) => resource.id);
                try {
                    const schedulesPromises = pavilionsIds.map((pavilionId) => {
                        return getSchedulePavilionData(calendarDate, pavilionId)
                            .then((response) => response.json())
                            .then((data) => {
                                if (data.status === 'success') {
                                    // if saturday and sunday lock all day
                                    let lockAllDay = [];

                                    if (
                                        moment(calendarDate).weekday() === 6 ||
                                        moment(calendarDate).weekday() === 0
                                    ) {
                                        lockAllDay = [
                                            {
                                                id: 1,
                                                start: moment(calendarDate).format(
                                                    'YYYY-MM-DD 00:00:00'
                                                ),
                                                end: moment(calendarDate).format(
                                                    'YYYY-MM-DD 23:59:59'
                                                ),
                                                groupId: 'locked',
                                                resourceId: pavilionId,
                                            },
                                        ];
                                    }

                                    return {
                                        pavilion_locked_slots: [
                                            ...data.data.schedulePavilion
                                                .pavilion_locked_slots,
                                            ...lockAllDay,
                                        ],
                                        pavilion_ranges:
                                            data.data.schedulePavilion
                                                .pavilion_ranges,
                                        id: pavilionId,
                                    };
                                }
                                return null;
                            })
                            .catch(error => {
                                console.error(`Error fetching schedule for pavilion ${pavilionId}:`, error);
                                return null;
                            });
                    });
                
                    const results = await Promise.all(schedulesPromises);
                    setPavilionsSchedules(results.filter(Boolean));
                } catch (error) {
                    console.error('Error fetching pavilion schedules:', error);
                    toastr.error('Error al cargar los horarios de pabellones');
                }
            };
            
            fetchPavilionSchedules();
        }
    }, [resources, calendarDate]);

    useEffect(() => {
        if (pavilionsSchedules.length > 0) {
            const _items = [];
            pavilionsSchedules.forEach((pavilion) => {
                const new_pavilion_ranges = pavilion.pavilion_ranges.map(
                    (item) => {
                        return {
                            ...item,
                            editable: false,
                            overlap: false,
                            selectable: false,
                            // display: "inverse-background",
                        };
                    }
                );

                const new_locked_slots = pavilion.pavilion_locked_slots.map(
                    (item) => {
                        return {
                            id: item.id,
                            title: '',
                            start: item.start,
                            end: item.end,
                            textColor: 'black',
                            backgroundColor: '#eff2f7',
                            groupId: item.groupId,
                            pavilion_id: item.id,
                            reservation_id: item.reservation_id,
                            resourceId: item.resourceId,
                            surgery_info: item.surgery_info,
                            editable: false,
                            overlap: false,
                            selectable: false,
                            display:
                                item.groupId === 'locked'
                                    ? 'background'
                                    : 'inverse-background',
                        };
                    }
                );

                _items.push(...new_pavilion_ranges, ...new_locked_slots);
            });

            if (selectedEvent) {
                const found = _items.find(
                    (item) => item.id === selectedEvent.id
                );
                if (!found) {
                    _items.push(selectedEvent);
                }
            }
            setMergedEvents(_items);
        }
    }, [pavilionsSchedules, selectedEvent]);

    const handleClinicChange = (e) => {
        setSelectedClinicId(parseInt(e.target.value, 10));
    };

    const UnSelectSlot = (e) => {
        setSelectedEvent(null);
    };

    const selectSlot = (e) => {
        const { id } = e.resource;
        const pavilion = pavilionsSchedules.find(
            (pavilion) => pavilion.id == id
        );
        if (!pavilion) {
            toastr.warning('No se encontró el pabellón');
            return;
        }
        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        const _selectedDate = moment(e.startStr).format('YYYY-MM-DD HH:mm:ss');

        const { hours, minutes } = getTotalTimeSurgeon();

        let endDate = moment(_selectedDate)
            .add(hours, 'hours')
            .add(minutes, 'minutes')
            .format('YYYY-MM-DD HH:mm:ss');

        let scheduleAvailable = [...pavilion.pavilion_ranges].find(
            (schedule) => {
                return (
                    schedule.groupId === 'available' &&
                    moment(schedule.start).isBefore(_selectedDate) &&
                    moment(schedule.end).isAfter(_selectedDate)
                );
            }
        );

        if (!scheduleAvailable) {
            toastr.warning(
                'No puedes asignar el horario fuera del horario del pabellón'
            );
            return;
        }

        //reglas de validación
        // no se puede agendar el mismo día
        // si la hora actual es antes de las 15:00 se puede agendar a partir del día siguiente
        // si la hora actual es después de las 15:00 se puede agendar a partir del día sub siguiente

        const LIMIT_TIME = moment().format('YYYY-MM-DD 15:00:00');
        let ALLOW_FROM = dateNow;

        if (dateNow < LIMIT_TIME) {
            ALLOW_FROM = moment(dateNow)
                .add(1, 'days')
                .format('YYYY-MM-DD 00:00:00');
        }

        if (dateNow >= LIMIT_TIME) {
            ALLOW_FROM = moment(dateNow)
                .add(2, 'days')
                .format('YYYY-MM-DD 00:00:00');
        }

        if (ALLOW_FROM < _selectedDate) {
            const slot = {
                id: Math.floor(Math.random() * 1000000001),
                title: 'Reservar este bloque',
                start: _selectedDate,
                end: endDate,
                textColor: 'black',
                color: '#00BBB7',
                pavilion_id: Number(id),
                editable: true,
                overlap: false,
                selectable: true,
                groupId: 'available',
                surgery_info: {
                    pavilion_id: Number(id),
                    start: _selectedDate,
                    end: endDate,
                },
                display: 'background',
                resourceId: id,
            };
            setSelectedEvent(slot);
            setSelectedPavilion(slot.pavilion_id);
        } else {
            toastr.warning('No puedes asignar una hora que ya ha pasado.');
        }
    };

    const renderEventContent = (eventInfo) => {
        return (
            <>
                <div className="row">
                    <div>{eventInfo.timeText}</div>
                    <div>{eventInfo.event.title}</div>
                </div>
            </>
        );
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
            <div className="mb-3">
                <label htmlFor="clinic-select" className="form-label">
                    Seleccionar clínica:
                </label>
                <select
                    id="clinic-select"
                    className="form-select"
                    value={selectedClinicId || ''}
                    onChange={handleClinicChange}
                >
                    <option value="">-- Seleccione una clínica --</option>
                    {clinics.map((clinic) => (
                        <option key={clinic.id} value={clinic.id}>
                            {clinic.name} {clinic.is_preferred ? ' - (Preferida)' : ''}
                        </option>
                    ))}
                </select>
            </div>
            
            <FullCalendar
                datesSet={handleDateChange}
                ref={timeGridDay}
                locale={'es'}
                schedulerLicenseKey={KEY}
                plugins={[
                    BootstrapTheme,
                    resourceTimeGridPlugin,
                    interactionPlugin,
                ]}
                initialView="resourceTimeGridDay"
                dayCount={1}
                datesAboveResources={true}
                headerToolbar={{
                    left: '',
                    center: 'title',
                    right: '',
                }}
                events={mergedEvents}
                eventClick={UnSelectSlot}
                themeSystem="bootstrap"
                height="calc(100vh - 320px)"
                slotMinTime={slotMinTime}
                slotMaxTime={slotMaxTime}
                expandRows={true}
                dayMaxEvents={true}
                weekends={true}
                firstDay={1}
                slotDuration="00:30:00"
                editable={false}
                selectable={true}
                eventContent={renderEventContent}
                select={selectSlot}
                eventTimeFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    meridiem: false,
                }}
                slotLabelFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                }}
                resources={resources}
                allDaySlot={false}
            />
        </>
    );
};

export default CalendarPavilion;