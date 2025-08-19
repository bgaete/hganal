import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormHolidayCalendar from './FormHolidayCalendar';
import { HolidayCalendarContext } from '../../../../context/Admin/HolidayCalendarContext';
import { ServiceHolidayCalendar } from '../../../../services/Service';
import LazyLoading from '../../../../components/LazyLoading';
import useHolidayCalendars from '../../../../hooks/useHolidayCalendar';

const ModalEditHolidayCalendar = () => {
    const formId = 'holidayCalendars-edit-';
    const {
        loadingUpdateHolidayCalendarId,
        updateHolidayCalendarId,
        holidayCalendar,
        setHolidayCalendar,
        loadingHolidayCalendarId,
        setLoadingHolidayCalendarId,
        getHolidayCalendarId,
    } = useHolidayCalendars();

    const defaultHolidayCalendar = {
        date: '',
        name: '',
    };

    const {
        showingModalHolidayCalendarEdit,
        hideModalHolidayCalendarEdit,
        holidayCalendarId,
        onSuccessHolidayCalendarEdit,
    } = useContext(HolidayCalendarContext);

    useEffect(() => {
        if (holidayCalendarId) {
            edit();
        }
    }, [holidayCalendarId]);

    const edit = () => {
        getHolidayCalendarId(holidayCalendarId);
    };

    const update = () => {
        updateHolidayCalendarId(
            holidayCalendar,
            holidayCalendarId,
            onSuccessHolidayCalendarEdit,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalHolidayCalendarEdit();
        setHolidayCalendar(defaultHolidayCalendar);
    };

    const onExited = () => {
        setHolidayCalendar(defaultHolidayCalendar);
        setLoadingHolidayCalendarId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${
                holidayCalendar ? holidayCalendar.first_name : ''
            }`}
            show={showingModalHolidayCalendarEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateHolidayCalendarId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Actualizar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={update}
                    >
                        <i className=" fa fa-save" /> Actualizar
                    </button>
                )
            }
        >
            {loadingHolidayCalendarId ? (
                <FormHolidayCalendar
                    data={holidayCalendar}
                    setData={setHolidayCalendar}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditHolidayCalendar;
