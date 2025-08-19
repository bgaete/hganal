import React, { useContext, useEffect, useState } from 'react';
import useFetch from '../../../../hooks/helpers/useFetch';
import LazyLoadingWithCard from '../../../../components/LazyLoadingWithCard';
import {
    STEP_CONFIRMATION,
    STEP_SCHEDULE,
    STEP_TEAM_SELECTION,
} from '../../../../context/PavilionReservation/data';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import toastr from 'toastr';
import moment from 'moment';
import { AuthContext } from '../../../../context/AuthContext';
import useMonthsAllowed from '../../../../hooks/useMonthsAllowed';

const StepRequest = () => {

    const { getMaxDateAllowed } = useMonthsAllowed();

    const [selectedLocalDate, setSelectedLocalDate] = useState(null);
    const { loading } = useFetch();

    const {
        setStep,
        setSelectedPavilion,
        selectedEvent,
        setSelectedEvent,
        setRequestType,
        getTotalTimeSurgeon,
    } = useContext(PavilionReservationContext);

    useEffect(() => {
        setSelectedPavilion(null);
        setRequestType('NORMAL');
    }, []);

    useEffect(() => {
        if (selectedLocalDate) {
            selectSlot(selectedLocalDate);
        }
    }, [selectedLocalDate]);

    const { surgeon } = useContext(AuthContext);

    const selectSlot = (selectedLocalDate) => {
        const dateNow = moment().format('YYYY-MM-DD HH:mm:ss');
        const selectedDate = moment(selectedLocalDate).format(
            'YYYY-MM-DD HH:mm:ss'
        );

        if (dateNow < selectedDate) {
            const { hours, minutes } = getTotalTimeSurgeon();

            let endDate = moment(selectedDate)
                .add(hours, 'hours')
                .add(minutes, 'minutes')
                .format('YYYY-MM-DD HH:mm:ss');
            endDate = moment(endDate)
                .add(30, 'minutes')
                .format('YYYY-MM-DD HH:mm:ss');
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

    const prevStep = () => {
        setStep(STEP_TEAM_SELECTION);
    };

    const nextStep = () => {
        if (selectedEvent) {
            setStep(STEP_CONFIRMATION);
        } else {
            toastr.info(
                `Por favor selecciona al un pabellón para continuar y un bloque para continuar.`
            );
        }
    };

    const stepSchedule = () => {
        setStep(STEP_SCHEDULE);
    };

    const handleSetDate = (e) => {
        const limit = getMaxDateAllowed() + 'T23:59'
        const date = moment(e.target.value).format('YYYY-MM-DD HH:mm:ss');

        if (date > limit) {
            toastr.warning('La fecha seleccionada no está en el rango permitido.');
            setSelectedLocalDate('');
        } else {
            setSelectedLocalDate(e.target.value);
        }
    }

    return loading ? (
        <LazyLoadingWithCard height="calc(100vh -  410px)" />
    ) : (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box mt-1">
                <div className="row">
                    {surgeon && surgeon.isBlock ? (
                        <div className={`col-12 ${loading ? 'd-none' : ''}`}>
                            <button
                                className="btn btn-primary"
                                onClick={stepSchedule}
                            >
                                Agendar con bloque{' '}
                                <i className="fa fa-chevron-right" />
                            </button>
                        </div>
                    ) : null}
                </div>
                <div className="row mt-2">
                    <div className="col">
                        <div className="mb-3">
                            <label htmlFor="selected_date">
                                Seleccione una Fecha y Hora
                            </label>
                            <input
                                type="datetime-local"
                                id="selected_date"
                                name="selected_date"
                                className="form-control"
                                value={selectedLocalDate}
                                max={getMaxDateAllowed() + 'T23:59'}
                                onChange={handleSetDate}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-12 text-right mt-0">
                <button
                    className="btn btn-outline-primary me-3"
                    onClick={prevStep}
                >
                    <i className="fa fa-chevron-left" /> Anterior
                </button>
                <button className="btn btn-primary" onClick={nextStep}>
                    Continuar <i className="fa fa-chevron-right" />
                </button>
            </div>
        </div>
    );
};

export default StepRequest;
