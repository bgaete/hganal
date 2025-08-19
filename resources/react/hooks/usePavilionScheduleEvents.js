import React, { useContext, useEffect, useState } from 'react';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import ScheduleEventsController from '../app/pavilion-reservation/infrastructure/controllers/ScheduleEventsController';
import { AuthContext } from '../context/AuthContext';
import { ScheduleEventEntity } from '../app/pavilion-reservation/domain/entities/ScheduleEventEntity';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';

const usePavilionScheduleEvents = () => {
    const [loading, setLoading] = useState(false);
    const [loadingSchedulePavilion, setLoadingSchedulePavilion] =
        useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [scheduleEvents, setScheduleEvents] = useState([]);
    const [schedulePavilion, setSchedulePavilion] = useState([]);

    const getSchedulePavilion = async (pavilion_id) => {
        setLoadingSchedulePavilion(true);
        fetch(
            ServiceAdmin.PAVILION.SCHEDULE_PAVILION.INDEX.replace(
                ':id',
                pavilion_id
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    setSchedulePavilion([...data.data.pavilion_locked_slots]);
                }
            });
    };

    const addEventSchedulePavilion = async (
        pavilion_id,
        start_date,
        end_date
    ) => {
        setLoadingSchedulePavilion(true);
        await fetch(ServiceAdmin.PAVILION.SCHEDULE_PAVILION.STORE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                pavilion_id: pavilion_id,
                start_date: start_date,
                end_date: end_date,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    toastr.success('Horario agregado con éxito.');
                }
            });
    };

    const deleteEventSchedulePavilion = async (id) => {
        setLoadingSchedulePavilion(true);
        await fetch(ServiceAdmin.PAVILION.SCHEDULE_PAVILION.DELETE, {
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
        getSchedulePavilion,
        addEventSchedulePavilion,
        deleteEventSchedulePavilion,
        scheduleEvents,
        schedulePavilion,
        loadingSchedulePavilion,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default usePavilionScheduleEvents;
