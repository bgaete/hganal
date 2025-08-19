import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import moment from 'moment';
import { getFormData } from '../helpers/globalUtils';
const useHolidayCalendars = () => {
    const defaultHolidayCalendar = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        phone_code: '+56',
        phone: '',
    };

    const [loadingHolidayCalendars, setLoadingHolidayCalendars] =
        useState(false);
    const [holidayCalendars, setHolidayCalendars] = useState([]);
    const [loadingHolidayCalendarId, setLoadingHolidayCalendarId] =
        useState(false);
    const [loadingUpdateHolidayCalendarId, setLoadingUpdateHolidayCalendarId] =
        useState(false);
    const [loadingCreateHolidayCalendar, setLoadingCreateHolidayCalendar] =
        useState(false);
    const [holidayCalendar, setHolidayCalendar] = useState(
        defaultHolidayCalendar
    );

    const getHolidayCalendars = async () => {
        setLoadingHolidayCalendars(true);
        fetch(ServiceAdmin.HOLIDAY_CALENDAR.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setHolidayCalendars(data.data.holiday_calendars);
                    setLoadingHolidayCalendars(false);
                }
            });
    };

    const getHolidayCalendarId = (holidayCalendarId) => {
        setLoadingHolidayCalendarId(true);

        fetch(
            ServiceAdmin.HOLIDAY_CALENDAR.SHOW.replace(
                ':id',
                holidayCalendarId
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setHolidayCalendar(data.data.holiday_calendar);
                    setLoadingHolidayCalendarId(true);
                }
            });

        setLoadingHolidayCalendarId(false);
    };

    const saveHolidayCalendar = (
        holidayCalendarCreate,
        onSuccessHolidayCalendarCreate = null,
        handleClose = null
    ) => {
        let formData = getFormData(holidayCalendarCreate);
        setLoadingCreateHolidayCalendar(true);

        fetch(ServiceAdmin.HOLIDAY_CALENDAR.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingHolidayCalendars(true);
                if (data.status == 'success') {
                    toastr.success('Día registrado correctamente.');
                    onSuccessHolidayCalendarCreate();
                    handleClose();
                } else {
                    toastr.error(data.data.holidayCalendar.message);
                }
                setLoadingCreateHolidayCalendar(false);
            });
    };

    const destroyHolidayCalendar = (id, name = 'este registro') => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                'Si eliminas <b>' +
                name +
                '</b>, la información será irrecuperable.',
            icon: 'warning',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            setLoadingHolidayCalendars(true);
            if (result.value) {
                fetch(
                    ServiceAdmin.HOLIDAY_CALENDAR.DESTROY.replace(':id', id),
                    {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                    }
                )
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Calendario de dias libres eliminado correctamente.'
                            );
                            getHolidayCalendars().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el feriado.'
                            );
                            getHolidayCalendars().then();
                        }
                    });
            }
        });
        setLoadingHolidayCalendars(false);
    };

    const updateHolidayCalendarId = (
        holidayCalendarUpdate,
        holidayCalendarId,
        onSuccessHolidayCalendarEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateHolidayCalendarId(true);

        let formData = getFormData(holidayCalendarUpdate);

        fetch(
            ServiceAdmin.HOLIDAY_CALENDAR.UPDATE.replace(
                ':id',
                holidayCalendarId
            ),
            {
                method: 'POST',
                body: formData,
            }
        )
            .then((response) => response.json())
            .then((_holidayCalendar) => {
                if (_holidayCalendar.status === 'success') {
                    toastr.success('Calendario de dias libres Actualizado.');
                    onSuccessHolidayCalendarEdit();
                    handleClose();
                }
                setLoadingUpdateHolidayCalendarId(false);
            });
    };

    return {
        holidayCalendars,
        holidayCalendar,
        setHolidayCalendar,
        loadingHolidayCalendarId,
        setLoadingHolidayCalendarId,
        getHolidayCalendars,
        getHolidayCalendarId,
        destroyHolidayCalendar,
        updateHolidayCalendarId,
        saveHolidayCalendar,
        loadingCreateHolidayCalendar,
        setLoadingHolidayCalendars,
        loadingUpdateHolidayCalendarId,
        loadingHolidayCalendars,
    };
};

export default useHolidayCalendars;
