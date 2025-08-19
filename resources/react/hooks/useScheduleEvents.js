import React, { useContext, useEffect, useState } from 'react';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import ScheduleEventsController from '../app/pavilion-reservation/infrastructure/controllers/ScheduleEventsController';
import { AuthContext } from '../context/AuthContext';
import { ScheduleEventEntity } from '../app/pavilion-reservation/domain/entities/ScheduleEventEntity';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';

const useScheduleEvents = () => {
    const [loading, setLoading] = useState(false);
    const [loadingScheduleSurgeonBlock, setLoadingScheduleSurgeonBlock] =
        useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [scheduleEvents, setScheduleEvents] = useState([]);
    const [scheduleSurgeonBlock, setScheduleSurgeonBlock] = useState([]);

    const getScheduleEvents = async (surgeon_id, date) => {
        setLoading(true);
        setErrorMessage(null);
        const _scheduleEvents =
            await ScheduleEventsController.getScheduleEvents(surgeon_id, date);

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

    const getScheduleSurgeonBlock = async (surgeon_id, pavilion_id) => {
        setLoadingScheduleSurgeonBlock(true);
        fetch(ServiceAdmin.SCHEDULE_BLOCK.INDEX, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                surgeon_id: surgeon_id,
                pavilion_id: pavilion_id,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingScheduleSurgeonBlock(false);
                if (data.status === 'success') {
                    setScheduleSurgeonBlock([
                        ...data.data.scheduleSurgeonBlock.pavilion_locked_slots,
                        ...data.data.scheduleSurgeonBlock.pavilion_ranges,
                    ]);
                }
            });
    };

    const addEventScheduleSurgeonBlock = async (
        surgeon_id,
        pavilion_id,
        start_date,
        end_date
    ) => {
        setLoadingScheduleSurgeonBlock(true);
        await fetch(ServiceAdmin.SCHEDULE_BLOCK.STORE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                surgeon_id: surgeon_id,
                pavilion_id: pavilion_id,
                start_date: start_date,
                end_date: end_date,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingScheduleSurgeonBlock(false);
                if (data.status === 'success') {
                    toastr.success('Horario agregado con éxito.');
                }
            });
    };

    const deleteEventScheduleSurgeonBlock = async (id) => {
        setLoadingScheduleSurgeonBlock(true);
        await fetch(ServiceAdmin.SCHEDULE_BLOCK.DELETE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: id }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingScheduleSurgeonBlock(false);
                if (data.status === 'success') {
                    toastr.success('Horario eliminado con éxito.');
                } else {
                    toastr.error('No se pudo eliminar el horario.');
                }
            });
    };

    return {
        getScheduleEvents,
        getScheduleSurgeonBlock,
        addEventScheduleSurgeonBlock,
        deleteEventScheduleSurgeonBlock,
        scheduleEvents,
        scheduleSurgeonBlock,
        loadingScheduleSurgeonBlock,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default useScheduleEvents;
