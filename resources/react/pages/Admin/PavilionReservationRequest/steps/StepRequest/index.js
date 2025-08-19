import React, { useContext, useEffect, useState } from 'react';
import useFetch from '../../../../../hooks/helpers/useFetch';
import LazyLoadingWithCard from '../../../../../components/LazyLoadingWithCard';
import {
    STEP_CONFIRMATION,
    STEP_PATIENT,
    STEP_SCHEDULE,
    STEP_TEAM_SELECTION,
} from '../../../../../context/Admin/PavilionReservationRequest/data';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import toastr from 'toastr';
import moment from 'moment';
import { AuthContext } from '../../../../../context/AuthContext';
import SchedulePavilion from '../../components/SchedulePavilion';

const StepRequest = () => {
    const [selectedLocalDate, setSelectedLocalDate] = useState(null);
    const { doFetch, response, loading, exception } = useFetch();

    const {
        setStep,
        setSelectedPavilion,
        selectedEvent,
        selectedSurgeon,
        setRequestType,
    } = useContext(PavilionReservationRequestContext);

    useEffect(() => {
        setSelectedPavilion(null);
        setRequestType('NORMAL');
    }, []);

    useEffect(() => {
        if (selectedLocalDate) {
            selectSlot(selectedLocalDate);
        }
    }, [selectedLocalDate]);

    const { auth } = useContext(AuthContext);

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

    return loading ? (
        <LazyLoadingWithCard height="calc(100vh -  410px)" />
    ) : (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box mt-1">
                <div className="row">
                    {selectedSurgeon.isBlock ? (
                        <div className={`col-12 ${loading ? 'd-none' : ''}`}>
                            <button
                                className="btn btn-primary my-1"
                                onClick={stepSchedule}
                            >
                                Agendar con bloque{' '}
                                <i className="fa fa-chevron-right" />
                            </button>
                        </div>
                    ) : null}
                </div>
                <div className="row mt-2">
                    <SchedulePavilion />

                    {/*<div className="col">*/}
                    {/*    <div className="mb-3">*/}
                    {/*        <label htmlFor="selected_date">*/}
                    {/*            Seleccione una Fecha y Hora*/}
                    {/*        </label>*/}
                    {/*        <input*/}
                    {/*            type="datetime-local"*/}
                    {/*            id="selected_date"*/}
                    {/*            name="selected_date"*/}
                    {/*            className="form-control"*/}
                    {/*            value={selectedLocalDate}*/}
                    {/*            onChange={(e) =>*/}
                    {/*                setSelectedLocalDate(e.target.value)*/}
                    {/*            }*/}
                    {/*        />*/}
                    {/*    </div>*/}
                    {/*</div>*/}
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
