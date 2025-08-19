import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormHolidayCalendar from './FormHolidayCalendar';
import { HolidayCalendarContext } from '../../../../context/Admin/HolidayCalendarContext';
import {
    ServiceAdmin,
    ServicePavilionBudget,
} from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import useHolidayCalendars from '../../../../hooks/useHolidayCalendar';
import moment from 'moment';
import { getFormData } from '../../../../helpers/globalUtils';

const ModalCreateHolidayCalendar = () => {
    const formId = 'holidayCalendars-create-';

    const {
        showingModalHolidayCalendarCreate,
        hideModalHolidayCalendarCreate,
        onSuccessHolidayCalendarCreate,
    } = useContext(HolidayCalendarContext);

    const { saveHolidayCalendar, loadingCreateHolidayCalendar } =
        useHolidayCalendars();

    const defaultData = {
        date: '',
        name: '',
    };

    const [data, setData] = useState(defaultData);

    const emailValidate = (email) => {
        fetch(ServicePavilionBudget.VALIDATION_EMAIL.replace(':email', email), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success' && data.data) {
                    setInputError(
                        'email',
                        'El email ya se encuentra registrado.'
                    );
                }
            });
    };

    const store = () => {
        saveHolidayCalendar(data, onSuccessHolidayCalendarCreate, handleClose);
    };

    const handleClose = () => {
        hideModalHolidayCalendarCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo HolidayCalendaristrador"
            show={showingModalHolidayCalendarCreate}
            handleClose={handleClose}
            centered
            size="lg"
            actionButton={
                loadingCreateHolidayCalendar ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <FormHolidayCalendar
                data={data}
                setData={setData}
                formId={formId}
                showInputPassword={true}
            />
        </DefaultModal>
    );
};

export default ModalCreateHolidayCalendar;
