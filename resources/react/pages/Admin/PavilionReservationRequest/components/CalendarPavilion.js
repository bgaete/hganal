import React, { useContext, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { getShortSpanishDayName } from '../../../../helpers/dates';
import BootstrapTheme from '@fullcalendar/bootstrap';
//css
import '@fullcalendar/bootstrap/main.css';
import usePavilionReservation from '../../../../hooks/usePavilionReservation';
import toastr from 'toastr';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';
import useMonthsAllowed from '../../../../hooks/useMonthsAllowed';

const CalendarPavilion = ({ selectedPavilion }) => {
    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const { getMaxDateAllowed } = useMonthsAllowed();

    const viewType = window.innerWidth < 768 ? 'timeGridDay' : 'timeGridWeek';
    const timeGridDay = useRef();
    const [calendarDate, setCalendarDate] = useState(
        moment().format('YYYY-MM-DD')
    );

    const { schedulePavilion, getSchedulePavilion } = usePavilionReservation();

    // Importar las funciones necesarias del contexto
    const { 
        selectedEvent, 
        setSelectedEvent, 
        getTotalTimeSurgeon,
        selectedOtherInfo
    } = useContext(PavilionReservationRequestContext);

    const [cursor, setCursor] = useState(1);

    const [mergedEvents, setMergedEvents] = useState([]);
    
    // Estados para tooltip y arrastre
    const [isDragging, setIsDragging] = useState(false);
    const [tooltip, setTooltip] = useState({
        show: false,
        content: '',
        x: 0,
        y: 0
    });

    useEffect(() => {
        setMergedEvents([...schedulePavilion]);
    }, [schedulePavilion]);

    useEffect(() => {
        if (selectedEvent) {
            setMergedEvents([...schedulePavilion, selectedEvent]);
        } else {
            setMergedEvents([...schedulePavilion]);
        }
    }, [selectedEvent]);

    useEffect(() => {
        getSchedulePavilion(calendarDate, selectedPavilion).then();
    }, [selectedPavilion, calendarDate]);

    // Función corregida para el header de los días
    const dayHeaderContent = (args) => {
        // Asegurar que moment esté configurado en español
        moment.locale('es');
        
        // Obtener el día de la semana usando moment().day() en lugar de weekday()
        const day = moment(args.date).day();
        
        // Lógica para actualizar calendarDate cuando es lunes (1)
        if (day === 1) {
            const first = moment(args.date).format('YYYY-MM-DD');
            if (first !== calendarDate) {
                setCalendarDate(first);
            }
        }

        // Método alternativo más directo para obtener el día en español
        const dayName = moment(args.date).format('dddd').substring(0, 3).toUpperCase();
        const formattedDate = moment(args.date).format('DD-MMM').toUpperCase();

        return `${dayName} ${formattedDate}`;
    };

    const UnSelectSlot = (e) => {
        setSelectedEvent(null);
    };

    // Función para renderizar el contenido de eventos con estilo moderno
    const renderEventContent = (eventInfo) => {
        const { surgeon, patient, procedures, latex_allergy, anesthetist_staff, text_anesthetist_staff, reservation_id } = eventInfo.event._def.extendedProps;
        const isAvailableSlot = !!reservation_id;
        const hasLatexAllergy = latex_allergy === 'SI';
        
        // Función para mostrar tooltip
        const showTooltip = (e) => {
            // No mostrar tooltip si estamos arrastrando
            if (isDragging) return;
            
            e.preventDefault();
            e.stopPropagation();
            
            const lines = [];
            
            if (surgeon) {
                lines.push(`👨‍⚕️ Cirujano: ${surgeon.acronym ?? `${surgeon.first_name} ${surgeon.last_name}`}`);
            }
            if (procedures) {
                lines.push(`🏥 Procedimientos: ${procedures}`);
            }
            if (patient) {
                lines.push(`👤 Paciente: ${patient.first_name}`);
            }
            if (latex_allergy === 'SI') {
                lines.push(`⚠️ ALERGIA AL LATEX`);
            }
            if (text_anesthetist_staff || anesthetist_staff) {
                lines.push(`💉 Anestesista: ${text_anesthetist_staff || anesthetist_staff}`);
            }
            
            const startTime = moment(eventInfo.event.start).format('HH:mm');
            const endTime = moment(eventInfo.event.end).format('HH:mm');
            lines.push(`⏰ Horario: ${startTime} - ${endTime}`);
            
            setTooltip({
                show: true,
                content: lines.join('\n'),
                x: e.clientX + 10,
                y: e.clientY - 10
            });
        };

        // Función para ocultar tooltip
        const hideTooltip = () => {
            setTooltip(prev => ({ ...prev, show: false }));
        };

        // Función para actualizar posición del tooltip
        const updateTooltipPosition = (e) => {
            if (tooltip.show && !isDragging) {
                setTooltip(prev => ({
                    ...prev,
                    x: e.clientX + 10,
                    y: e.clientY - 10
                }));
            }
        };

        return (
            <>
                <div 
                    className={`modern-event-card ${hasLatexAllergy ? 'latex-alert' : ''}`}
                    onMouseEnter={showTooltip}
                    onMouseLeave={hideTooltip}
                    onMouseMove={updateTooltipPosition}
                    style={{ 
                        height: '100%', 
                        overflow: 'hidden',
                        cursor: 'pointer',
                        position: 'relative',
                        userSelect: 'none'
                    }}
                >
                    {/* Header con acciones */}
                    <div className="event-header">
                        <div className="action-buttons">
                            {isAvailableSlot && ( 
                                <>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            hideTooltip();
                                            // Aquí puedes agregar funciones de edición si las necesitas
                                        }}
                                        className="action-btn edit-btn"
                                        title="Editar reserva"
                                    >
                                        <i className="fa fa-pencil" />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            hideTooltip();
                                            // Aquí puedes agregar funciones de información si las necesitas
                                        }}
                                        className="action-btn info-btn"
                                        title="Ver información"
                                    >
                                        <i className="fa fa-info" />
                                    </button>
                                </>
                            )}
                        </div>
                        <div className="event-badges">
                            {hasLatexAllergy && (
                                <span className="latex-badge" title="Alergia al látex">
                                    ⚠️
                                </span>
                            )}
                            {isAvailableSlot && ( 
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        hideTooltip();
                                        UnSelectSlot({ event: eventInfo.event });
                                    }}
                                    className="action-btn delete-btn"
                                    title="Eliminar reserva"
                                >
                                    <i className="fa fa-trash" />
                                </button>
                            )}
                        </div>
                    </div>
                    
                    {/* Contenido del evento */}
                    <div className="event-content">
                        {/* Cirujano */}
                        {surgeon && (
                            <div className="surgeon-info">
                                <i className="fa fa-user-md surgeon-icon"></i>
                                <span className="surgeon-name">
                                    {surgeon.acronym || `${surgeon.first_name?.charAt(0)}.${surgeon.last_name?.charAt(0)}.`}
                                </span>
                            </div>
                        )}
                        
                        {/* Procedimiento */}
                        {procedures && (
                            <div className="procedure-info">
                                <span className="procedure-text">{procedures}</span>
                            </div>
                        )}
                        
                        {/* Paciente */}
                        {patient && (
                            <div className="patient-info">
                                <i className="fa fa-user patient-icon"></i>
                                <span className="patient-name">{patient.first_name}</span>
                            </div>
                        )}

                        {/* Horario */}
                        <div className="time-info">
                            <i className="fa fa-clock-o time-icon"></i>
                            <span className="time-text">
                                {moment(eventInfo.event.start).format('HH:mm')} - 
                                {moment(eventInfo.event.end).format('HH:mm')}
                            </span>
                        </div>
                    </div>
                </div>
            </>
        );
    };

    const selectSlot = (e) => {
        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        console.log('e data', e);
        const selectedDate = moment(e.startStr).format('YYYY-MM-DD HH:mm:ss');

        // Verificar que selectedOtherInfo existe y tiene time_surgeon
        if (!selectedOtherInfo || !selectedOtherInfo.time_surgeon) {
            toastr.warning('Por favor, primero seleccione el tiempo requerido para el procedimiento');
            return;
        }

        // Usar el tiempo del campo "Tiempo requerido para el procedimiento" (time_surgeon)
        const surgeonTime = getTotalTimeSurgeon();
        
        // Verificar que el tiempo es válido
        if (surgeonTime.hours === 0 && surgeonTime.minutes === 0) {
            toastr.warning('El tiempo requerido para el procedimiento no está configurado correctamente');
            return;
        }

        // Usar el tiempo del campo time_surgeon
        const hours = surgeonTime.hours;
        const minutes = surgeonTime.minutes;

        console.log('Tiempo del cirujano:', { hours, minutes, selectedOtherInfo });

        let endDate = moment(selectedDate)
            .add(hours, 'hours')
            .add(minutes, 'minutes')
            .format('YYYY-MM-DD HH:mm:ss');

        // Agregar 30 minutos adicionales (buffer)
        endDate = moment(endDate)
            .add(30, 'minutes')
            .format('YYYY-MM-DD HH:mm:ss');

        let scheduleAvailable = schedulePavilion.find(
            (schedule) =>
                schedule.groupId === 'available' &&
                moment(schedule.start).isBefore(selectedDate) &&
                moment(schedule.end).isAfter(selectedDate)
        );

        /*if (!scheduleAvailable) {
            toastr.warning(
                'No puedes asignar el horario fuera del horario del pabellón'
            );
            return;
        }*/

        if (dateNow < selectedDate) {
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

    // CSS mejorado para el calendario
    const modernCalendarStyles = `
        /* Contenedor principal del calendario */
        .fc {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            border: 1px solid #e5e7eb;
        }

        /* Toolbar del calendario */
        .fc-toolbar {
            background: #2a3042;
            padding: 20px !important;
            border: none !important;
            margin-bottom: 0 !important;
        }

        .fc-toolbar-title {
            color: white !important;
            font-size: 1.5rem !important;
            font-weight: 600 !important;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .fc-button {
            background: rgba(255, 255, 255, 0.2) !important;
            border: 1px solid rgba(255, 255, 255, 0.3) !important;
            color: white !important;
            border-radius: 8px !important;
            padding: 8px 16px !important;
            font-weight: 500 !important;
            transition: all 0.3s ease !important;
        }

        .fc-button:hover {
            background: rgba(255, 255, 255, 0.3) !important;
            border-color: rgba(255, 255, 255, 0.5) !important;
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .fc-button:focus {
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3) !important;
        }

        .fc-button-active {
            background: rgba(255, 255, 255, 0.9) !important;
            color: #667eea !important;
        }

        /* Headers de días */
        .fc-col-header {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            border-bottom: 2px solid #dee2e6 !important;
        }

        .fc-col-header-cell {
            padding: 12px 8px !important;
            text-align: center;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #495057;
            font-size: 13px;
        }

        /* Celdas de tiempo */
        .fc-timegrid-slot {
            border-color: #e9ecef !important;
            height: 40px !important;
        }

        .fc-timegrid-slot:hover {
            background-color: #f8f9fa !important;
        }

        .fc-timegrid-slot-label {
            color: #6c757d;
            font-size: 12px;
            font-weight: 500;
        }

        /* Grid lines */
        .fc-scrollgrid {
            border-color: #e9ecef !important;
        }

        .fc-scrollgrid-sync-table {
            border-collapse: separate !important;
            border-spacing: 0 !important;
        }

        /* Eventos modernos */
        .modern-event-card {
            background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
            border: 1px solid #dee2e6;
            border-radius: 8px;
            padding: 8px;
            margin: 2px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            position: relative;
            min-height: 80px;
        }

        .modern-event-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
            border-color: #007bff;
        }

        .modern-event-card.latex-alert {
            background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
            border-color: #ffc107;
            border-width: 2px;
        }

        /* Header del evento */
        .event-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 6px;
            min-height: 20px;
        }

        .action-buttons {
            display: flex;
            gap: 4px;
        }

        .action-btn {
            background: rgba(0, 123, 255, 0.1);
            border: 1px solid rgba(0, 123, 255, 0.2);
            color: #007bff;
            border-radius: 4px;
            padding: 2px 4px;
            font-size: 10px;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 18px;
            height: 18px;
        }

        .action-btn:hover {
            background: #007bff;
            color: white;
            transform: scale(1.1);
        }

        .action-btn.edit-btn {
            background: rgba(40, 167, 69, 0.1);
            border-color: rgba(40, 167, 69, 0.2);
            color: #28a745;
        }

        .action-btn.edit-btn:hover {
            background: #28a745;
            color: white;
        }

        .action-btn.delete-btn {
            background: rgba(220, 53, 69, 0.1);
            border-color: rgba(220, 53, 69, 0.2);
            color: #dc3545;
        }

        .action-btn.delete-btn:hover {
            background: #dc3545;
            color: white;
        }

        .action-btn.info-btn {
            background: rgba(23, 162, 184, 0.1);
            border-color: rgba(23, 162, 184, 0.2);
            color: #17a2b8;
        }

        .action-btn.info-btn:hover {
            background: #17a2b8;
            color: white;
        }

        /* Badges del evento */
        .event-badges {
            display: flex;
            gap: 4px;
            align-items: center;
        }

        .latex-badge {
            background: #dc3545;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }

        /* Contenido del evento */
        .event-content {
            display: flex;
            flex-direction: column;
            gap: 3px;
            font-size: 11px;
        }

        .surgeon-info {
            display: flex;
            align-items: center;
            gap: 4px;
            font-weight: 600;
            color: #495057;
        }

        .surgeon-icon {
            color: #007bff;
            font-size: 12px;
        }

        .surgeon-name {
            font-size: 12px;
        }

        .procedure-info {
            color: #6c757d;
            font-style: italic;
            font-size: 10px;
            line-height: 1.2;
        }

        .procedure-text {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .patient-info {
            display: flex;
            align-items: center;
            gap: 4px;
            color: #28a745;
            font-weight: 500;
        }

        .patient-icon {
            color: #28a745;
            font-size: 12px;
        }

        .patient-name {
            font-size: 11px;
        }

        .time-info {
            display: flex;
            align-items: center;
            gap: 4px;
            color: #6c757d;
            font-size: 10px;
            margin-top: auto;
        }

        .time-icon {
            color: #6c757d;
            font-size: 11px;
        }

        .time-text {
            font-weight: 500;
        }

        /* Tooltip mejorado */
        .custom-tooltip {
            position: fixed;
            background: linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(33, 37, 41, 0.9) 100%);
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 13px;
            line-height: 1.5;
            z-index: 9999;
            pointer-events: none;
            max-width: 320px;
            white-space: pre-line;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(8px);
        }

        .custom-tooltip::before {
            content: '';
            position: absolute;
            top: -6px;
            left: 16px;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-bottom: 6px solid rgba(0, 0, 0, 0.9);
        }

        /* Slots de tiempo con hover */
        .fc-timegrid-slot:hover {
            background: linear-gradient(135deg, rgba(0, 123, 255, 0.05) 0%, rgba(0, 123, 255, 0.1) 100%) !important;
        }

        /* Scroll personalizado */
        .fc-scrollgrid-liquid {
            overflow: auto;
        }

        .fc-scrollgrid-liquid::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }

        .fc-scrollgrid-liquid::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
        }

        .fc-scrollgrid-liquid::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 4px;
        }

        .fc-scrollgrid-liquid::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
        }

        /* Línea de tiempo actual */
        .fc-timegrid-now-indicator-line {
            border-color: #dc3545 !important;
            border-width: 2px !important;
        }

        .fc-timegrid-now-indicator-arrow {
            border-color: #dc3545 !important;
        }

        /* Mejoras responsivas */
        @media (max-width: 768px) {
            .fc-toolbar {
                padding: 15px !important;
            }
            
            .fc-toolbar-title {
                font-size: 1.2rem !important;
            }
            
            .fc-button {
                padding: 6px 12px !important;
                font-size: 12px !important;
            }
            
            .modern-event-card {
                padding: 6px;
                min-height: 70px;
            }
            
            .event-content {
                font-size: 10px;
            }
            
            .action-btn {
                width: 16px;
                height: 16px;
                font-size: 9px;
            }
        }

        @media (max-width: 576px) {
            .fc-toolbar {
                flex-direction: column;
                gap: 10px;
            }
            
            .modern-event-card {
                min-height: 60px;
                padding: 4px;
            }
            
            .event-content {
                font-size: 9px;
                gap: 2px;
            }
        }

        /* Estados especiales */
        .fc-event-past {
            opacity: 0.6 !important;
            filter: grayscale(50%);
        }

        .fc-event-today {
            border-left: 4px solid #ffc107 !important;
        }

        /* Mejoras de accesibilidad */
        .fc-button:focus-visible {
            outline: 2px solid #fff !important;
            outline-offset: 2px !important;
        }

        .action-btn:focus-visible {
            outline: 2px solid #007bff !important;
            outline-offset: 1px !important;
        }
    `;
    

    return (
        <>
            <style>{modernCalendarStyles}</style>
            
            <div className="calendar-container">
                <FullCalendar
                    datesSet={handleDateChange}
                    dayHeaderContent={dayHeaderContent}
                    ref={timeGridDay}
                    plugins={[BootstrapTheme, timeGridPlugin, interactionPlugin]}
                    initialView={viewType}
                    validRange={{
                        end: getMaxDateAllowed(),
                    }}
                    viewClassNames="agendaWeek"
                    handleWindowResize={true}
                    themeSystem="bootstrap"
                    height="1200px"
                    slotMinTime={slotMinTime}
                    slotMaxTime={slotMaxTime}
                    expandRows={true}
                    select={selectSlot}
                    eventClick={UnSelectSlot}
                    events={mergedEvents}
                    eventContent={renderEventContent}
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
                    nowIndicator={true}
                />

                {/* Tooltip mejorado */}
                {tooltip.show && !isDragging && (
                    <div 
                        className="custom-tooltip"
                        style={{
                            left: `${tooltip.x}px`,
                            top: `${tooltip.y}px`
                        }}
                    >
                        {tooltip.content}
                    </div>
                )}
            </div>
        </>
    );
};

export default CalendarPavilion;
