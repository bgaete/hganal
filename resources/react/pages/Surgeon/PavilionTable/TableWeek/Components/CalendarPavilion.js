import React, { useContext, useEffect, useRef, useState, useMemo } from 'react';
import moment from 'moment';
import FullCalendar, { formatDate } from '@fullcalendar/react';
//css
import '@fullcalendar/bootstrap/main.css';
import SweetAlert from 'sweetalert2';
import resourceTimeGridPlugin from '@fullcalendar/resource-timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import BootstrapTheme from '@fullcalendar/bootstrap';
import useSchedulePavilionReservationEvents from '../../../../../hooks/useSchedulePavilionReservationEvents';
import usePavilionReservation from '../../../../../hooks/usePavilionReservation';
import { PavilionRequestContext } from '../../../../../context/Admin/PavilionRequestContext';
import { ServiceAdmin } from '../../../../../services/Service';
import { getShortSpanishDayName } from '../../../../../helpers/dates';
import ModalSlotEditCalendar from '../../../../components/ModalSlotEditCalendar';
import ModalInformationSlot from '../../../../components/ModalInformationSlot';
import toastr from 'toastr';
import useClinic from '../../../../../hooks/useClinic';

import { AuthContext } from '../../../../../context/AuthContext';

const CalendarPavilion = ({ pavilion, clinicId }) => {
    const KEY = '0771805225-fcs-1661543562';

    // Refs y estados
    const { auth } = React.useContext(AuthContext);
    const timeGridDay = useRef();
    const [calendarStartDate, setCalendarStartDate] = useState(
        moment().format('YYYY-MM-DD')
    );
    const [calendarEndDate, setCalendarEndDate] = useState(
        moment().format('YYYY-MM-DD')
    );
    const [eventSlotSelection, setEventSlotSelection] = useState(null);
    const [pavilionSlotEdit, setPavilionSlotEdit] = useState('');
    const [showModalSlotEdit, setShowModalSlotEdit] = useState(false);
    const [showModalInformationSlot, setShowModalInformationSlot] =
        useState(false);
    const [mergedEvents, setMergedEvents] = useState([]);
    const [resources, setResources] = useState([]);
    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');
    const [isDragging, setIsDragging] = useState(false);


    // Contextos
    const { pavilionReservationsResponse, getAllPavilionReservation } =
        useSchedulePavilionReservationEvents();
    const { getPavilionReservationId, pavilionReservation } =
        usePavilionReservation();
    const [selectedClinicId, setSelectedClinicId] = useState(clinicId);
    const { clinics, getClinics, fetchPavilions } = useClinic();

    const {
        cancelEventSchedulePavilionReservation,
        addEventSchedulePavilionReservation,
        schedulePavilion,
        setSchedulePavilionIni,
        getScheduleRangeDate,
    } = useSchedulePavilionReservationEvents();

    // Efectos
    useEffect(() => {
        setMergedEvents([...schedulePavilion]);
    }, [schedulePavilion]);

    useEffect(() => {
        getPavilionReservationId(-1);
        //getScheduleRangeDate(-1, calendarStartDate, calendarEndDate);
        getScheduleRangeDate(
            -1,
            calendarStartDate,
            calendarEndDate,
            auth?.userType === 'assistant'
                ? auth?.surgeonSelected?.id ?? 99999
                : auth?.id
        ).then();
        getAllPavilionReservation();
    }, [pavilion, calendarStartDate]);

    useEffect(() => {
        const fetchClinics = async () => {
            try {
                await getClinics();
            } catch (error) {
                console.error('Error fetching clinics:', error);
            }
        };
        fetchClinics();
    }, [getClinics]);

    useEffect(() => {
        if (clinics.length > 0 && !selectedClinicId) {
            setSelectedClinicId(clinics[0].id); // Set the first clinic as selected by default
        }
    }, [clinics, selectedClinicId]);

    useEffect(() => {
        if (selectedClinicId) {
            const loadPavilions = async () => {
                try {
                    const pavilions = await fetchPavilions(selectedClinicId);
                    const clinicResources = pavilions.map(
                        (pavilion, index) => ({
                            id: pavilion.id,
                            title:
                                typeof pavilion.code === 'string'
                                    ? pavilion.code
                                    : JSON.stringify(pavilion.code),
                            eventOverlap: true,
                            eventAllow: () => true,
                            className: `resource-style-${index}`,
                        })
                    );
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

    // Funciones auxiliares - CORREGIDA
    const dayHeaderContent = (args) => {
        // Usar .day() en lugar de .weekday() para obtener el día de la semana estándar
        // donde domingo = 0, lunes = 1, martes = 2, etc.
        const day = moment(args.date).day();
        
        return `${getShortSpanishDayName(day)} ${moment(args.date)
            .locale('es')
            .format('DD-MMM')
            .toUpperCase()}`;
    };

    const selectSlotDrop = async (e) => {
        const propsEvents = e._def.extendedProps;
        const response = await fetch(
            ServiceAdmin.PAVILION_RESERVATION.GET_PAVILION_RESERVATION.replace(
                ':id',
                propsEvents.reservation_id
            ),
            { method: 'GET', headers: { 'Content-Type': 'application/json' } }
        );

        const data = await response.json();
        if (data.status === 'success') {
            const _pavilionReservation = data.data.pavilionReservation;
            const startDateSelection = moment(e.startStr).format(
                'YYYY-MM-DD HH:mm:ss'
            );
            const hours = Math.abs(
                moment
                    .duration(
                        moment(_pavilionReservation.start_date).diff(
                            moment(_pavilionReservation.end_date)
                        )
                    )
                    .asHours()
            );

            const endDateSelection = moment(e.startStr)
                .add(hours, 'hours')
                .format('YYYY-MM-DD HH:mm:ss');
            const startDateSelectionFormat = moment(e.startStr).format(
                'DD/MM/YYYY HH:mm'
            );
            const endDateSelectionFormat = moment(e.startStr)
                .add(hours, 'hours')
                .format('DD/MM/YYYY HH:mm');

            if (moment().isAfter(startDateSelection)) {
                toastr.warning('No puedes asignar una hora que ya ha pasado.');
                return;
            }

            SweetAlert.fire({
                title: '¿Estás seguro?',
                html: `¿Desea agendar desde el ${startDateSelectionFormat} hasta el ${endDateSelectionFormat}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#92c755',
                cancelButtonColor: '#f22314',
                confirmButtonText: 'Sí, agendar!',
                cancelButtonText: 'No, cancelar!',
            }).then((result) => {
                if (result.isConfirmed) {
                    addEventSchedulePavilionReservation(
                        _pavilionReservation.id,
                        pavilionSlotEdit,
                        startDateSelection,
                        endDateSelection
                    ).then(() => {
                        setPavilionSlotEdit('');
                        setShowModalSlotEdit(false);
                        getScheduleRangeDate(
                            -1,
                            calendarStartDate,
                            calendarEndDate
                        );
                        getAllPavilionReservation();
                    });
                }
            });
        }
    };

    const UnSelectSlot = (e) => {
        let propsEvents = e.event._def.extendedProps;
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
                    getScheduleRangeDate(
                        -1,
                        calendarStartDate,
                        calendarEndDate
                    ).then();
                });
            } else {
                getScheduleRangeDate(
                    -1,
                    calendarStartDate,
                    calendarEndDate
                ).then();
            }
        });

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
                    return true;
                }
            });
        }
    };

    const handleDateChange = (data) => {
        setCalendarStartDate(moment(data.start));
        setCalendarEndDate(moment(data.end));

        const dayOfWeek = moment(data.start).day();

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            setSlotMinTime('09:00:00');
            setSlotMaxTime('22:00:00');
        } else {
            setSlotMinTime('08:00:00');
            setSlotMaxTime('22:00:00');
        }
    };

    const handleEditButtonClick = (eventInfo) => {
        setShowModalSlotEdit(true);
        setEventSlotSelection(eventInfo.event);
        setPavilionSlotEdit(eventInfo.event._def.resourceIds[0]);
    };

    const handleInformationButtonClick = (eventInfo) => {
        setShowModalInformationSlot(true);
        setEventSlotSelection(eventInfo.event);
    };

     
    const [tooltip, setTooltip] = useState({
        show: false,
        content: '',
        x: 0,
        y: 0
    });

    const canEventBeDragged = (event) => {
        const extendedProps = event._def?.extendedProps;
        
        // Verificar si el evento tiene reservation_id (es una reserva real)
        const hasReservationId = !!extendedProps?.reservation_id;
        
        // Verificar si no es un evento de rango
        const isNotRange = event.display !== 'background';
        
        // Verificar si no está en el pasado
        const isNotInPast = moment(event.start).isAfter(moment());
        
        // Otros criterios específicos de tu aplicación
        const isNotLocked = extendedProps?.typeLock !== 'surgeon_schedule';
        
        return hasReservationId && isNotRange && isNotInPast && isNotLocked;
    };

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
                    className={`modern-event-card ${hasLatexAllergy ? 'latex-alert' : ''} ${!canEventBeDragged(eventInfo.event) ? 'event-locked' : ''}`}
                    onMouseEnter={showTooltip}
                    onMouseLeave={hideTooltip}
                    onMouseMove={updateTooltipPosition}
                    style={{ 
                        height: '100%', 
                        overflow: 'hidden',
                        cursor: 'pointer', // Solo cursor pointer para visualización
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
                                            handleInformationButtonClick(eventInfo);
                                        }}
                                        className="action-btn info-btn"
                                        title="Ver información"
                                    >
                                        <i className="mdi mdi-information-outline" />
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
                        </div>
                    </div>
                    
                    {/* Contenido del evento */}
                    <div className="event-content">
                        {/* Cirujano */}
                        {surgeon && (
                            <div className="surgeon-info">
                                <i className="mdi mdi-account-tie surgeon-icon"></i>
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
                                <i className="mdi mdi-account patient-icon"></i>
                                <span className="patient-name">{patient.first_name}</span>
                            </div>
                        )}

                        {/* Horario */}
                        <div className="time-info">
                            <i className="mdi mdi-clock-outline time-icon"></i>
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
    
    const dynamicStyles = useMemo(() => {
        if (resources.length === 0) return '';

        let styles = '';

        const countResources = resources.length * 3;
        for (let i = 1; i <= countResources; i++) {
            const colorIndex = (i - 1) % 6; // Ciclo de 6 colores
            const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e8', '#fff3e0', '#fce4ec', '#e0f2f1'];
            const borderColors = ['#2196f3', '#9c27b0', '#4caf50', '#ff9800', '#e91e63', '#009688'];
            
            const color = colors[colorIndex];
            const borderColor = borderColors[colorIndex];
            const nthChild = i + 2;

            styles += `
              .fc-resource-area th:nth-child(${nthChild}),
              .fc-timeline-lane:nth-child(${i}) {
                  background: ${color} !important;
                  border-left: 4px solid ${borderColor} !important;
              }
              `;
        }

        return styles;
    }, [resources]);

    const handleEventDrop = async (info) => {
        // Marcar que estamos arrastrando
        setIsDragging(true);
        
        try {
            const propsEvents = info.event._def.extendedProps;
            const reservationId = propsEvents.reservation_id;
            
            if (!reservationId) {
                toastr.warning('Este evento no puede ser movido.');
                info.revert();
                return;
            }

            if (!canEventBeDragged(info.event)) {
                toastr.warning('Este agendamiento no puede ser movido.');
                info.revert();
                return;
            }

            const newStartDate = moment(info.event.start).format('YYYY-MM-DD HH:mm:ss');
            const newEndDate = moment(info.event.end).format('YYYY-MM-DD HH:mm:ss');

            if (moment().isAfter(newStartDate)) {
                toastr.warning('No puedes asignar una hora que ya ha pasado.');
                info.revert();
                return;
            }

            const response = await fetch(
                ServiceAdmin.PAVILION_RESERVATION.GET_PAVILION_RESERVATION.replace(':id', reservationId),
                { method: 'GET', headers: { 'Content-Type': 'application/json' } }
            );
            const data = await response.json();

            if (data.status !== 'success') {
                toastr.error('No se encontró la reserva a actualizar');
                info.revert();
                return;
            }

            const startDateSelectionFormat = moment(newStartDate).format('DD/MM/YYYY HH:mm');
            const endDateSelectionFormat = moment(newEndDate).format('DD/MM/YYYY HH:mm');

            const result = await SweetAlert.fire({
                title: '🔄 Mover Reserva',
                html: `
                    <div style="text-align: left; margin: 20px 0;">
                        <p style="margin-bottom: 10px;"><strong>📅 Nueva fecha y hora:</strong></p>
                        <p style="background: #f8f9fa; padding: 10px; border-radius: 8px; margin: 0;">
                            <i class="mdi mdi-clock"></i> ${startDateSelectionFormat} - ${endDateSelectionFormat}
                        </p>
                    </div>
                `,
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#28a745',
                cancelButtonColor: '#6c757d',
                confirmButtonText: '<i class="mdi mdi-check"></i> Sí, mover reserva',
                cancelButtonText: '<i class="mdi mdi-close"></i> Cancelar',
                customClass: {
                    popup: 'swal-modern-popup',
                    title: 'swal-modern-title',
                    content: 'swal-modern-content'
                }
            });

            if (result.isConfirmed) {
                await addEventSchedulePavilionReservation(
                    reservationId,
                    info.event._def.resourceIds[0],
                    newStartDate,
                    newEndDate
                );
                
                await getScheduleRangeDate(-1, calendarStartDate, calendarEndDate);
                await getAllPavilionReservation();
                
                toastr.success('✅ Reserva movida exitosamente.', 'Éxito');
            } else {
                info.revert();
            }

        } catch (error) {
            console.error('Error al mover la reserva:', error);
            toastr.error('❌ Error al procesar el movimiento del evento.', 'Error');
            info.revert();
        } finally {
            setIsDragging(false);
        }
    };

    const handleEventDragStart = () => {
        setIsDragging(true);
        setTooltip(prev => ({ ...prev, show: false }));
        toastr.info('🖱️ Arrastra para mover la reserva', 'Moviendo...');
    };

    const handleEventDragStop = () => {
        setTimeout(() => {
            setIsDragging(false);
        }, 100);
    };

    // CSS moderno completo
    const modernCalendarStyles = `
        /* Contenedor principal del calendario */
        .fc {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            border: 1px solid #e5e7eb;
            margin: 20px 0;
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

        /* Headers de recursos (pabellones) */
        .fc-resource-area {
            background: linear-gradient(135deg, #00bbb8 0%, #00a8a6 100%);
            border-right: 2px solid #007b78 !important;
        }

        .fc-resource-area th {
            color: white !important;
            font-weight: 600 !important;
            text-align: center;
            padding: 12px 8px !important;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        /* Celdas de tiempo */
        .fc-timegrid-slot {
            border-color: #e9ecef !important;
            height: 40px !important;
        }

        .fc-timegrid-slot:hover {
            background: linear-gradient(135deg, rgba(0, 123, 255, 0.05) 0%, rgba(0, 123, 255, 0.1) 100%) !important;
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

        .modern-event-card.event-locked {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            opacity: 0.7;
            cursor: not-allowed !important;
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

        /* Efectos de arrastre */
        .fc-event-dragging {
            opacity: 0.8 !important;
            z-index: 1000 !important;
            transform: rotate(3deg) !important;
        }

        .fc-event.fc-event-mirror {
            opacity: 0.7 !important;
            border: 2px dashed #007bff !important;
            background: rgba(0, 123, 255, 0.1) !important;
            transform: scale(1.05) !important;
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

        .fc-event-urgent {
            animation: urgent-blink 2s infinite;
        }

        @keyframes urgent-blink {
            0%, 100% { border-color: #dc3545; }
            50% { border-color: #ff6b6b; }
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

        /* Loading states */
        .fc-event-loading {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
        }

        /* Estilos para SweetAlert */
        .swal-modern-popup {
            border-radius: 16px !important;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15) !important;
        }
        
        .swal-modern-title {
            color: #2c3e50 !important;
            font-weight: 600 !important;
        }
        
        .swal-modern-content {
            color: #495057 !important;
        }
        
        .swal2-confirm {
            border-radius: 8px !important;
            padding: 10px 20px !important;
            font-weight: 500 !important;
        }
        
        .swal2-cancel {
            border-radius: 8px !important;
            padding: 10px 20px !important;
            font-weight: 500 !important;
        }

        /* Compatibilidad con estilos antiguos */
        .event-content-enhanced {
            height: 100%;
            overflow: hidden;
            position: relative;
            user-select: none;
        }

        .event-content-enhanced:hover {
            background-color: rgba(255, 255, 255, 0.1) !important;
        }
    `;

    return (
        <>
            <style>{dynamicStyles}</style>
            <style>{modernCalendarStyles}</style>
            
            <div className="calendar-container">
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
                    // Solo visualización - NO editable
                    editable={false} 
                    eventStartEditable={false}
                    eventDurationEditable={false}
                    eventResourceEditable={false}
                    // Deshabilitar drag & drop
                    // eventDrop={handleEventDrop}
                    // eventDragStart={handleEventDragStart}
                    // eventDragStop={handleEventDragStop}
                    dayHeaderContent={dayHeaderContent}
                    initialView="resourceTimeGridFourDay"
                    datesAboveResources={true}
                    firstDay={1}
                    slotDuration="00:30:00"
                    expandRows={true}
                    slotMinTime={slotMinTime}
                    slotMaxTime={slotMaxTime}
                    selectable={false}
                    scrollTime="08:00:00"
                    dayMaxEvents={true}
                    themeSystem="bootstrap"
                    height="calc(100vh - 320px)"
                    weekends={true}
                    views={{
                        resourceTimeGridFourDay: {
                            type: 'resourceTimeGrid',
                            duration: { days: 3 },
                            buttonText: '3 días',
                            dateIncrement: { days: 1 },
                        },
                        resourceTimeGridDay: {
                            type: 'resourceTimeGridDay',
                            buttonText: 'día',
                        },
                    }}
                    headerToolbar={{
                        left: 'prev,next',
                        center: 'title',
                        right: 'resourceTimeGridDay,resourceTimeGridFourDay',
                    }}
                    allDaySlot={false}
                    events={mergedEvents}
                    eventTimeFormat={{
                        hour: '2-digit',
                        minute: '2-digit',
                        meridiem: false,
                    }}
                    slotLabelFormat={{
                        hour: '2-digit',
                        minute: '2-digit',
                    }}
                    eventContent={renderEventContent}
                    resources={resources}
                    // Configuraciones para mejor visualización
                    eventOverlap={true}
                    selectOverlap={false}
                    eventOrder="start,-duration,allDay,title"
                    nowIndicator={true}
                    scrollTimeReset={false}
                    aspectRatio={1.8}
                />

                {/* Tooltip mejorado */}
                {tooltip.show && (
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

            {/* Modales */}
            {showModalInformationSlot && (
                <ModalInformationSlot
                    showModalInformationSlot={showModalInformationSlot}
                    setShowModalInformationSlot={setShowModalInformationSlot}
                    surgeon={eventSlotSelection._def.extendedProps.surgeon}
                    patient={eventSlotSelection._def.extendedProps.patient}
                />
            )}
        </>
    );
};

export default CalendarPavilion;