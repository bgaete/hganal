import React, { useContext, useEffect } from 'react';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import {
    STEP_CONFIRMATION,
    STEP_REQUEST,
    STEP_TEAM_SELECTION,
} from '../../../../../context/Admin/PavilionReservationRequest/data';
import toastr from 'toastr';
import Calendar from '../../components/Calendar';
import LazyLoading from '../../../../../components/LazyLoading';
import { AuthContext } from '../../../../../context/AuthContext';

const StepSchedule = () => {
    const { setStep, scheduleEvents, selectedEvent, setRequestType } =
        useContext(PavilionReservationRequestContext);

    useEffect(() => {
        setRequestType('BLOCK');
    }, []);

    const prevStep = () => {
        setStep(STEP_TEAM_SELECTION);
    };

    const stepRequest = () => {
        setStep(STEP_REQUEST);
    };

    const nextStep = () => {
        if (selectedEvent) {
            setStep(STEP_CONFIRMATION);
        } else {
            toastr.info(
                `Por favor selecciona al menos un pabellón para continuar y un bloque para continuar.`
            );
        }
    };

    return (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box">
                <div className="row">
                    <div className={`col-12 ${scheduleEvents ? 'd-none' : ''}`}>
                        <LazyLoading height="calc(100vh - 460px)" />
                    </div>
                    <div
                        className={`col-12 ${!scheduleEvents ? 'd-none' : ''}`}
                    >
                        <button
                            className="btn btn-primary my-1"
                            onClick={stepRequest}
                        >
                            Agendar con solicitud{' '}
                            <i className="fa fa-chevron-right" />
                        </button>
                    </div>

                    <div
                        className={`col-12 ${!scheduleEvents ? 'd-none' : ''}`}
                    >
                        <Calendar />
                    </div>
                </div>
            </div>
            <div className="col-12 text-right mt-4">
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

export default StepSchedule;
