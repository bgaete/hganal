import React, { useContext, useEffect, useRef, useState, useMemo } from 'react';
import moment from 'moment';
import FullCalendar, { formatDate } from '@fullcalendar/react';
import { getShortSpanishDayName } from '../../../../../../helpers/dates';
import useSchedulePavilionReservationEvents from '../../../../../../hooks/useSchedulePavilionReservationEvents';
//css
import '@fullcalendar/bootstrap/main.css';
import SweetAlert from 'sweetalert2';
import resourceTimeGridPlugin from '@fullcalendar/resource-timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import usePavilionReservation from '../../../../../../hooks/usePavilionReservation';
import { PavilionRequestContext } from '../../../../../../context/Admin/PavilionRequestContext';
import BootstrapTheme from '@fullcalendar/bootstrap';
import { ServiceAdmin } from '../../../../../../services/Service';
import ModalSlotEditCalendar from '../../../../../components/ModalSlotEditCalendar';
import ModalInformationSlot from '../../../../../components/ModalInformationSlot';
import useClinic from '../../../../../../hooks/useClinic';
import toastr from 'toastr';

import { set } from 'date-fns';

const CalendarPavilion = ({ pavilion }) => {
    // Context and State Management
    const {
        selectedReservation,
        getAllPavilionReservation,
        getSelectedReservation,
    } = useContext(PavilionRequestContext);

    const [currentReservation, setCurrentReservation] = useState({});

    const { clinics, getClinics, fetchPavilions, setClinic } = useClinic();

    const { getPavilionReservationId, pavilionReservation } =
        usePavilionReservation();
    const {
        cancelEventSchedulePavilionReservation,
        loadingSchedulePavilion,
        addEventSchedulePavilionReservation,
        schedulePavilion,
        setSchedulePavilionIni,
        getScheduleRangeDate,
    } = useSchedulePavilionReservationEvents();

    const [id, setId] = useState(null);
    const [selectedClinicId, setSelectedClinicId] = useState(null);
    const [resources, setResources] = useState([]);
    const [calendarStartDate, setCalendarStartDate] = useState(
        moment().format('YYYY-MM-DD')
    );

    const [slotMinTime, setSlotMinTime] = useState('08:00:00');
    const [slotMaxTime, setSlotMaxTime] = useState('20:00:00');

    const [reservation, setReservation] = useState([]);

    const [calendarEndDate, setCalendarEndDate] = useState(
        moment().format('YYYY-MM-DD')
    );
    const [eventSlotSelection, setEventSlotSelection] = useState(null);
    const [pavilionSlotEdit, setPavilionSlotEdit] = useState('');
    const [showModalSlotEdit, setShowModalSlotEdit] = useState(false);
    const [showModalInformationSlot, setShowModalInformationSlot] =
        useState(false);
    const [cursor, setCursor] = useState(1);
    const [mergedEvents, setMergedEvents] = useState([]);

    const timeGridDay = useRef();
    const KEY = '0771805225-fcs-1661543562';

    // Effects
    useEffect(() => {
        // Configurar locale español para moment
        moment.locale('es');
    }, []);

    useEffect(() => {
        const loadClinicData = async () => {
            try {
                // Si hay selectedReservation y no hay datos en reservation, cargar desde la API
                if (selectedReservation && reservation.length === 0) {
                    const response = await fetch(
                        ServiceAdmin.PAVILION_RESERVATION.GET_PAVILION_RESERVATION.replace(
                            ':id',
                            selectedReservation
                        ),
                        {
                            method: 'GET',
                            headers: { 'Content-Type': 'application/json' },
                        }
                    );
                    const data = await response.json();

                    if (data.data.pavilionReservation.surgeon?.clinics) {
                        const formattedClinics =
                            data.data.pavilionReservation.surgeon.clinics.map(
                                (clinic) => ({
                                    id: clinic.id,
                                    name: clinic.name,
                                    is_preferred: clinic?.pivot?.is_preferred,
                                })
                            );

                        setReservation(formattedClinics);
                        setClinic(formattedClinics);

                        // Solo establecer la clínica preferida si no hay una selección actual
                        const preferredClinic = formattedClinics.find(
                            (clinic) => clinic.is_preferred
                        );
                        if (selectedClinicId == null && preferredClinic) {
                            setSelectedClinicId(preferredClinic.id);
                        }
                    }
                }
                // Si no hay datos en clinics ni en reservation, cargar clinics desde el endpoint
                if (clinics.length === 0 && reservation.length === 0) {
                    await getClinics();
                    if (selectedClinicId == null && clinics.length > 0) {
                        setSelectedClinicId(clinics[0].id);
                    }
                }
            } catch (error) {
                console.error('Error loading clinic data:', error);
                toastr.error(
                    'Error al cargar las clínicas. Por favor, intente nuevamente.'
                );
            }
        };

        loadClinicData();
    }, [
        selectedReservation,
        getClinics,
        clinics.length,
        reservation.length,
        selectedClinicId,
    ]);

    useEffect(() => {
        if (reservation) {
            const preferredClinic = reservation.find(
                (clinic) => clinic.is_preferred
            );
            if (!selectedClinicId && preferredClinic) {
                setSelectedClinicId(preferredClinic.id);
            }
        } else if (clinics.length > 0 && !selectedClinicId) {
            setSelectedClinicId(clinics[0].id);
        }
    }, [clinics, selectedClinicId, reservation]);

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

    useEffect(() => {
        setId(selectedReservation);
        setCurrentReservation(getSelectedReservation(selectedReservation));
    }, [selectedReservation]);

    useEffect(() => {
        if (id) {
            const fetchReservationData = async () => {
                try {
                    await getPavilionReservationId(id);
                    await getScheduleRangeDate(
                        id,
                        calendarStartDate,
                        calendarEndDate
                    );
                } catch (error) {
                    console.error('Error fetching reservation data:', error);
                    toastr.error(
                        'Error al cargar las reservas. Intente nuevamente.'
                    );
                }
            };
            fetchReservationData();
        }
    }, [id, calendarStartDate, calendarEndDate]);

    useEffect(() => {
        setMergedEvents([...schedulePavilion]);
    }, [schedulePavilion]);

    // Handlers
    const handleClinicChange = (e) => {
        setSelectedClinicId(parseInt(e.target.value, 10));
    };

    const handleDateChange = (data) => {
        setCalendarStartDate(moment(data.start));
        setCalendarEndDate(moment(data.end));

        const dayOfWeek = moment(data.start).day();

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            setSlotMinTime('08:00:00');
            setSlotMaxTime('20:00:00');
        } else {
            setSlotMinTime('08:00:00');
            setSlotMaxTime('20:00:00');
        }
    };

    const handleWeek = (type) => {
        if (type === 'minus' && cursor > 1) setCursor((prev) => prev - 1);
        if (type === 'plus') setCursor((prev) => prev + 1);
    };

    const addEventSchedulePavilionReservationSafe = async (
        id,
        resourceId,
        startDate,
        endDate
    ) => {
        try {
            await addEventSchedulePavilionReservation(
                id,
                resourceId,
                startDate,
                endDate
            );
            getScheduleRangeDate(id, calendarStartDate, calendarEndDate);
            getAllPavilionReservation();
        } catch (error) {
            console.error('Error al agendar la reserva:', error);
            toastr.error(
                'No se pudo completar la reserva. Intente nuevamente.'
            );
        }
    };

    // Función para actualizar eventos existentes (nueva)
    const updateEventSchedulePavilionReservation = async (
        reservationId,
        resourceId,
        startDate,
        endDate
    ) => {
        try {
            const response = await fetch(
                ServiceAdmin.PAVILION_RESERVATION.UPDATE_SCHEDULE_PAVILION_RESERVATION?.replace(
                    ':id',
                    reservationId
                ) || ServiceAdmin.PAVILION_RESERVATION.GET_PAVILION_RESERVATION.replace(
                    ':id',
                    reservationId
                ),
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        resource_id: resourceId,
                        start_date: startDate,
                        end_date: endDate,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error('Error en la respuesta del servidor');
            }

            return await response.json();
        } catch (error) {
            console.error('Error updating reservation:', error);
            throw error;
        }
    };

    // Función corregida para manejar el drag & drop
    const selectSlotDrop = async (dropInfo) => {
        try {
            const event = dropInfo.event;
            const propsEvents = event._def.extendedProps;
            
            if (!propsEvents || !propsEvents.reservation_id) {
                dropInfo.revert();
                toastr.error('No se puede mover esta reserva.');
                return;
            }

            // Obtener datos de la reserva
            const response = await fetch(
                ServiceAdmin.PAVILION_RESERVATION.GET_PAVILION_RESERVATION.replace(
                    ':id',
                    propsEvents.reservation_id
                ),
                {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                }
            );

            if (!response.ok) {
                throw new Error('Error al obtener datos de la reserva');
            }

            const data = await response.json();
            
            if (data.status !== 'success') {
                throw new Error('Respuesta no exitosa del servidor');
            }

            const _pavilionReservation = data.data.pavilionReservation;
            
            // Validaciones de fechas
            const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
            const newStartDate = moment(event.start).format('YYYY-MM-DD HH:mm:ss');
            
            if (dateNow > newStartDate) {
                dropInfo.revert();
                toastr.warning('No puedes mover una reserva a una hora que ya ha pasado.');
                return;
            }

            // Calcular duración original
            let hours = Math.abs(
                moment.duration(
                    moment(_pavilionReservation.start_date).diff(
                        moment(_pavilionReservation.end_date)
                    )
                ).asHours()
            );
            hours = hours > 24 ? hours - 24 : hours;
            
            const newEndDate = moment(event.start)
                .add(hours, 'hours')
                .format('YYYY-MM-DD HH:mm:ss');

            // Obtener el nuevo recurso
            const newResourceId = parseInt(event._def.resourceIds[0]);

            // Mostrar confirmación
            const startDateFormatted = moment(newStartDate).format('DD/MM/YYYY HH:mm');
            const endDateFormatted = moment(newEndDate).format('DD/MM/YYYY HH:mm');

            const result = await SweetAlert.fire({
                title: '🔄 Mover Reserva',
                html: `
                    <div style="text-align: left; margin: 20px 0;">
                        <p style="margin-bottom: 10px;"><strong>📅 Nueva fecha y hora:</strong></p>
                        <p style="background: #f8f9fa; padding: 10px; border-radius: 8px; margin: 0;">
                            <i class="mdi mdi-clock"></i> ${startDateFormatted} - ${endDateFormatted}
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
                // Realizar el movimiento
                await updateEventSchedulePavilionReservation(
                    propsEvents.reservation_id,
                    newResourceId,
                    newStartDate,
                    newEndDate
                );
                
                // Actualizar calendario
                await getScheduleRangeDate(id, calendarStartDate, calendarEndDate);
                await getAllPavilionReservation();
                
                toastr.success('✅ Reserva movida exitosamente.', 'Éxito');
            } else {
                dropInfo.revert();
            }

        } catch (error) {
            console.error('Error al mover la reserva:', error);
            dropInfo.revert();
            toastr.error('❌ Error al mover la reserva. Intente nuevamente.', 'Error');
        }
    };

    const selectSlot = (e) => {
        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        const startDateSelection = moment(e.startStr).format(
            'YYYY-MM-DD HH:mm:ss'
        );
        const hours =
            Math.abs(
                moment
                    .duration(
                        moment(pavilionReservation?.start_date).diff(
                            moment(pavilionReservation?.end_date)
                        )
                    )
                    .asHours()
            ) || 1; // Ensure a default value
        const endDateSelection = moment(e.startStr)
            .add(hours > 24 ? hours - 24 : hours, 'hours')
            .format('YYYY-MM-DD HH:mm:ss');

        if (dateNow > startDateSelection) {
            toastr.warning('No puedes asignar una hora que ya ha pasado.');
            return;
        }

        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: `¿Desea agendar desde el ${startDateSelection} hasta el ${endDateSelection}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314',
            confirmButtonText: 'Si, agendar!',
            cancelButtonText: 'No, cancelar!',
        }).then((result) => {
            if (result.value) {
                addEventSchedulePavilionReservationSafe(
                    id,
                    parseInt(e.resource.id),
                    startDateSelection,
                    endDateSelection
                );
            }
        });
    };

    const UnSelectSlot = (eventInfo) => {
        const propsEvents = eventInfo.event._def.extendedProps;

        if (!propsEvents || !propsEvents.reservation_id) {
            toastr.error('No se puede identificar la reserva seleccionada.');
            return;
        }

        SweetAlert.fire({
            title: '¿Estás seguro?',
            text: 'Esta acción eliminará este horario.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'No, cancelar',
        }).then((result) => {
            if (result.isConfirmed) {
                cancelEventSchedulePavilionReservation(
                    propsEvents.reservation_id
                )
                    .then(() => {
                        getScheduleRangeDate(
                            id,
                            calendarStartDate,
                            calendarEndDate
                        );
                        getAllPavilionReservation();
                        toastr.success('Reserva eliminada correctamente.');
                    })
                    .catch((error) => {
                        console.error('Error al eliminar la reserva:', error);
                        toastr.error(
                            'No se pudo eliminar la reserva. Intente nuevamente.'
                        );
                    });
            }
        });
    };

    const handleEditButtonClick = (eventInfo) => {
        setShowModalSlotEdit(true);
        setEventSlotSelection(eventInfo.event);
        setPavilionSlotEdit(eventInfo.event._def.resourceIds[0]);
    };

    const handleInformationButtonClick = (eventInfo) => {
        setEventSlotSelection(eventInfo.event);
        setShowModalInformationSlot(true);
    };

    // Función corregida para el header del día
    const dayHeaderContent = (args) => {
        // Usar moment con locale español y obtener el día correcto
        const dayMoment = moment(args.date).locale('es');
        const dayOfWeek = dayMoment.day(); // 0=domingo, 1=lunes, 2=martes, etc.
        
        // Mapeo correcto de días en español
        const spanishDays = {
            0: 'DOM',
            1: 'LUN', 
            2: 'MAR',
            3: 'MIE',
            4: 'JUE',
            5: 'VIE',
            6: 'SAB'
        };

        const dayName = spanishDays[dayOfWeek] || getShortSpanishDayName(dayOfWeek);
        const formattedDate = dayMoment.format('DD-MMM').toUpperCase();

        return `${dayName} ${formattedDate}`;
    };

    // Generate tooltip content
    const generateTooltipContent = (eventInfo) => {
        const props = eventInfo.event._def.extendedProps;
        const surgeon = props?.surgeon;
        const patient = props?.patient;
        const procedures = props?.procedures;
        const latexAllergy = props?.latex_allergy;
        const typeAnesthetist = props?.anesthetist_staff;
        const startTime = moment(eventInfo.event.startStr).format('HH:mm');
        const endTime = moment(eventInfo.event.endStr).format('HH:mm');

        let tooltipContent = `Horario: ${startTime} - ${endTime}`;
        
        if (surgeon) {
            const surgeonName = surgeon.acronym ?? `${surgeon.first_name} ${surgeon.last_name}`;
            tooltipContent += `\nCirujano: ${surgeonName}`;
        }
        
        if (patient) {
            tooltipContent += `\nPaciente: ${patient.first_name} ${patient.last_name}`;
        }
        
        if (procedures) {
            tooltipContent += `\nProcedimientos: ${procedures}`;
        }
        
        if (latexAllergy === 'SI') {
            tooltipContent += `\nAlergia al látex: Sí`;
        }
        
        if (typeAnesthetist) {
            tooltipContent += `\nTipo de anestesiólogo: ${typeAnesthetist}`;
        }

        return tooltipContent;
    };

    const [tooltip, setTooltip] = useState({
        show: false,
        content: '',
        x: 0,
        y: 0
    });

    const [isDragging, setIsDragging] = useState(false);

    // Handlers para controlar el estado de drag
    const handleEventDragStart = () => {
        setIsDragging(true);
        setTooltip(prev => ({ ...prev, show: false }));
        toastr.info('🖱️ Arrastra para mover la reserva', 'Moviendo...');
    };

    const handleEventDragStop = () => {
        setIsDragging(false);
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
                    className={`modern-event-card ${hasLatexAllergy ? 'latex-alert' : ''}`}
                    onMouseEnter={showTooltip}
                    onMouseLeave={hideTooltip}
                    onMouseMove={updateTooltipPosition}
                    style={{ 
                        height: '100%', 
                        overflow: 'hidden',
                        cursor: 'move',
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
                                            handleEditButtonClick(eventInfo);
                                        }}
                                        className="action-btn edit-btn"
                                        title="Editar reserva"
                                    >
                                        <i className="mdi mdi-pencil" />
                                    </button>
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
                            {isAvailableSlot && ( 
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        hideTooltip();
                                        UnSelectSlot(eventInfo);
                                    }}
                                    className="action-btn delete-btn"
                                    title="Eliminar reserva"
                                >
                                    <i className="mdi mdi-delete" />
                                </button>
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

    // CSS moderno completo
    const modernCalendarStyles = `
        /* Contenedor principal del formulario */
        .calendar-container {
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            border: 1px solid #e5e7eb;
            margin: 20px 0;
        }

        /* Formulario de selección de clínica */
        .clinic-form-section {
            background: #00bbb9;
            padding: 25px;
            color: white;
        }

        .form-label {
            color: white !important;
            font-weight: 600;
            font-size: 14px;
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .form-select {
            background: rgba(255, 255, 255, 0.9) !important;
            border: 1px solid rgba(255, 255, 255, 0.3) !important;
            border-radius: 8px !important;
            padding: 10px 15px !important;
            font-size: 14px !important;
            color: #495057 !important;
            transition: all 0.3s ease !important;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
        }

        .form-select:focus {
            background: white !important;
            border-color: rgba(255, 255, 255, 0.8) !important;
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3) !important;
            outline: none !important;
        }

        .form-select option {
            color: #495057 !important;
            background: white !important;
        }

        /* Campos de fecha */
        .date-inputs-section {
            background: #00bbb8;
            padding: 20px 25px;
            border-bottom: 1px solid #dee2e6;
        }

        .form-control {
            border: 1px solid #dee2e6 !important;
            border-radius: 8px !important;
            padding: 10px 15px !important;
            font-size: 14px !important;
            background: white !important;
            transition: all 0.3s ease !important;
        }

        .form-control:focus {
            border-color: #007bff !important;
            box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1) !important;
            outline: none !important;
        }

        .form-control[readonly] {
            background: #f8f9fa !important;
            color: #6c757d !important;
            cursor: not-allowed;
        }

        /* Contenedor principal del calendario */
        .fc {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: white;
            border: none;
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
            .clinic-form-section {
                padding: 20px;
            }
            
            .date-inputs-section {
                padding: 15px 20px;
            }
            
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
            
            .clinic-form-section {
                padding: 15px;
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

        .form-select:focus-visible,
        .form-control:focus-visible {
            outline: 2px solid #007bff !important;
            outline-offset: 2px !important;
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
    `;

    const formatDateTime = (date) => {
        return date ? moment(date).format('DD-MM-YYYY HH:mm') : '';
    };

    const startDateFormatted = formatDateTime(currentReservation?.start_date);
    const endDateFormatted = formatDateTime(currentReservation?.end_date);
    const hasReservationDates =
        currentReservation &&
        currentReservation.start_date &&
        currentReservation.end_date;

    return (
        <>
            <style>{dynamicStyles}</style>
            <style>{modernCalendarStyles}</style>
            
            <div className="calendar-container">
                {/* Sección de selección de clínica */}
                <div className="clinic-form-section">
                    <div className="mb-3">
                        <label htmlFor="clinic-select" className="form-label">
                            🏥 Seleccionar clínica
                        </label>
                        <select
                            id="clinic-select"
                            className="form-select"
                            value={selectedClinicId || ''}
                            onChange={handleClinicChange}
                        >
                            <option value="">-- Seleccione una clínica --</option>

                            {reservation.length > 0
                                ? reservation.map((clinic) => (
                                      <option key={clinic.id} value={clinic.id}>
                                          {clinic.name}{' '}
                                          {clinic.is_preferred ? ' ⭐ (Preferida)' : ''}
                                      </option>
                                  ))
                                : clinics.map((clinic) => (
                                      <option key={clinic.id} value={clinic.id}>
                                          {clinic.name}
                                      </option>
                                  ))}
                        </select>
                    </div>
                </div>

                {/* Sección de fechas propuestas */}
                {hasReservationDates && (
                    <div className="date-inputs-section">
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="start-date" className="form-label">
                                    📅 Inicio Propuesto
                                </label>
                                <input
                                    id="start-date"
                                    type="text"
                                    className="form-control"
                                    value={startDateFormatted}
                                    readOnly
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="end-date" className="form-label">
                                    🏁 Término Propuesto
                                </label>
                                <input
                                    id="end-date"
                                    type="text"
                                    className="form-control"
                                    value={endDateFormatted}
                                    readOnly
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Calendario */}
                <FullCalendar
                    datesSet={handleDateChange}
                    ref={timeGridDay}
                    locale="es"
                    schedulerLicenseKey={KEY}
                    plugins={[
                        BootstrapTheme,
                        resourceTimeGridPlugin,
                        interactionPlugin,
                    ]}
                    dayHeaderContent={dayHeaderContent}
                    datesAboveResources={true}
                    dayMaxEvents={true}
                    weekends={true}
                    firstDay={1}
                    slotDuration="00:30:00"
                    slotMinTime={slotMinTime}
                    slotMaxTime={slotMaxTime}
                    expandRows={true}
                    initialView="resourceTimeGridFourDay"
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
                    events={mergedEvents}
                    themeSystem="bootstrap"
                    height="calc(100vh - 320px)"
                    editable={true}
                    droppable={true}
                    selectable={true}
                    resources={resources}
                    eventStartEditable={true}
                    eventDurationEditable={false}
                    
                    // Configuración de drag & drop
                    eventDrop={selectSlotDrop}
                    eventDragStart={handleEventDragStart}
                    eventDragStop={handleEventDragStop}
                    
                    // Configuración de restricciones
                    selectConstraint={{
                        start: moment().format('YYYY-MM-DD'),
                        end: '2030-12-31'
                    }}
                    
                    eventConstraint={{
                        start: moment().format('YYYY-MM-DD'),
                        end: '2030-12-31'
                    }}
                    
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
                    eventContent={renderEventContent}
                    allDaySlot={false}
                    nowIndicator={true}
                    scrollTimeReset={false}
                    aspectRatio={1.8}
                />

                {/* Tooltip */}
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

                {/* Loading overlay durante drag */}
                {isDragging && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.1)',
                        zIndex: 9998,
                        pointerEvents: 'none'
                    }} />
                )}
            </div>

            {/* Modales */}
            {showModalSlotEdit && (
                <ModalSlotEditCalendar
                    eventSlotEdit={eventSlotSelection}
                    setEventSlotEdit={setEventSlotSelection}
                    updateSlotCalendar={selectSlotDrop}
                    sending={false}
                    showModalSlotEdit={showModalSlotEdit}
                    setShowModalSlotEdit={setShowModalSlotEdit}
                    pavilionSlotEdit={pavilionSlotEdit}
                    setPavilionSlotEdit={setPavilionSlotEdit}
                    clinics={clinics}
                    clinicId={selectedClinicId}
                />
            )}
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