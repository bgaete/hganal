import React, { useContext, useEffect, useState } from 'react';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import ScheduleEventsController from '../app/pavilion-reservation/infrastructure/controllers/ScheduleEventsController';
import { AuthContext } from '../context/AuthContext';
import { ScheduleEventEntity } from '../app/pavilion-reservation/domain/entities/ScheduleEventEntity';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { PavilionRequestContext } from '../context/Admin/PavilionRequestContext';

const useSchedulePavilionReservationEvents = () => {
    const [loading, setLoading] = useState(false);
    const [loadingSchedulePavilion, setLoadingSchedulePavilion] =
        useState(false);
    const [hasError, setHasError] = useState(false);
    const [pavilionReservationsResponse, setPavilionReservationsResponse] =
        useState([]);
    const [responseStatus, setResponseStatus] = useState(null);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [scheduleEvents, setScheduleEvents] = useState([]);
    const [schedulePavilionIni, setSchedulePavilionIni] = useState(false);
    const [schedulePavilion, setSchedulePavilion] = useState([]);

    const getAllPavilionReservation = async () => {
        setLoadingSchedulePavilion(true);
        fetch(ServiceAdmin.PAVILION_RESERVATION.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPavilionReservationsResponse(
                        data.data.pavilion_reservations
                    );
                    setLoadingSchedulePavilion(false);
                }
            });
    };

    const postAllPavilionReservation = async (filters) => {
        setLoadingSchedulePavilion(true);

        // Extraer las fechas de los filtros
        const { start_date, end_date } = filters;

        try {
            const params = new URLSearchParams({
                start_date, // Fecha de inicio
                end_date, // Fecha de fin
            });

            const response = await fetch(
                `${
                    ServiceAdmin.PAVILION_RESERVATION.INDEX
                }?${params.toString()}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            const data = await response.json();

            if (data.status === 'success') {
                setPavilionReservationsResponse(
                    data.data.pavilion_reservations
                );
            } else {
                console.error(
                    'Error en la respuesta:',
                    data.message || 'Error desconocido'
                );
                setPavilionReservationsResponse([]);
            }
        } catch (error) {
            console.error('Error en la solicitud:', error);
            setPavilionReservationsResponse([]);
        } finally {
            setLoadingSchedulePavilion(false);
        }
    };

    const getScheduleEvents = async (date) => {
        setLoading(true);
        setErrorMessage(null);
        const _scheduleEvents =
            await ScheduleEventsController.getScheduleEvents(date);

        if (_scheduleEvents instanceof FieldsValidationException) {
            setHasError(true);
            setErrorFields(_scheduleEvents.data);
            setErrorMessage('Error de campos');
            setLoading(false);
        }

        if (_scheduleEvents instanceof ForbiddenException) {
            setHasError(true);
            setErrorFields({
                email: [_scheduleEvents.message],
            });
            setErrorMessage(_scheduleEvents.message);
            setLoading(false);
        }
        if (_scheduleEvents instanceof ScheduleEventEntity) {
            setScheduleEvents([
                ..._scheduleEvents.event_available_block,
                ..._scheduleEvents.event_locked,
            ]);
        }
    };

    const getSchedule = async (id, date, surgeon_id = -1) => {
        setLoadingSchedulePavilion(true);
        fetch(ServiceAdmin.SCHEDULE_PAVILION_RESERVATION.GET_SCHEDULE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: id,
                date: date,
                surgeon_id: surgeon_id,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    setSchedulePavilion([
                        ...data.data.schedulePavilion.pavilion_locked_slots,
                        ...data.data.schedulePavilion.pavilion_ranges,
                    ]);
                }
            });
    };

    const getScheduleRangeDate = async (
        id,
        start_date,
        end_date,
        surgeon_id = -1
    ) => {
        setLoadingSchedulePavilion(true);
        fetch(
            ServiceAdmin.SCHEDULE_PAVILION_RESERVATION.GET_SCHEDULE_RANGE_DATE,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: id,
                    start_date: start_date,
                    end_date: end_date,
                    surgeon_id: surgeon_id,
                }),
            }
        )
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    setSchedulePavilion([
                        ...data.data.schedulePavilion.pavilion_locked_slots,
                        ...data.data.schedulePavilion.pavilion_ranges,
                    ]);
                }
            });
    };

    const getSchedulePavilion = async (
        id,
        date,
        pavilion_id,
        surgeon_id = -1
    ) => {
        setLoadingSchedulePavilion(true);
        fetch(ServiceAdmin.SCHEDULE_PAVILION_RESERVATION.INDEX, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: id,
                date: date,
                pavilion_id: pavilion_id,
                surgeon_id: surgeon_id,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    setSchedulePavilion([
                        ...data.data.schedulePavilion.pavilion_locked_slots,
                        ...data.data.schedulePavilion.pavilion_ranges,
                    ]);
                }
            });
    };

    const addEventSchedulePavilionReservation = async (
        id,
        pavilion_id,
        start_date,
        end_date
    ) => {
        setSchedulePavilionIni(true);
        setLoadingSchedulePavilion(true);
        await fetch(ServiceAdmin.SCHEDULE_PAVILION_RESERVATION.STORE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: id,
                pavilion_id: pavilion_id,
                start_date: start_date,
                end_date: end_date,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setSchedulePavilionIni(true);
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    toastr.success('Horario agregado con éxito.');
                }
            });
    };

    const cancelEventSchedulePavilionReservation = async (id) => {
        setLoadingSchedulePavilion(true);
        await fetch(ServiceAdmin.SCHEDULE_PAVILION_RESERVATION.DELETE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    toastr.success('Horario eliminado con éxito.');
                } else {
                    toastr.error('No se pudo eliminar el horario.');
                }
            });
    };

    return {
        postAllPavilionReservation,
        getScheduleEvents,
        getSchedulePavilion,
        getSchedule,
        getScheduleRangeDate,
        getAllPavilionReservation,
        pavilionReservationsResponse,
        responseStatus,
        setLoadingSchedulePavilion,
        addEventSchedulePavilionReservation,
        cancelEventSchedulePavilionReservation,
        scheduleEvents,
        schedulePavilionIni,
        setSchedulePavilionIni,
        setSchedulePavilion,
        schedulePavilion,
        loadingSchedulePavilion,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default useSchedulePavilionReservationEvents;
