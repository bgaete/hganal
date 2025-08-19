import React, { useContext, useEffect, useState } from 'react';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import useFetch from '../../../../hooks/helpers/useFetch';
import moment from 'moment';

import {
    STEP_REQUEST,
    STEP_SCHEDULE,
    STEP_TEAM_SELECTION,
} from '../../../../context/PavilionReservation/data';

import { v4 as uuidv4 } from 'uuid';
import ResumeTable from './ResumeTable';
import {
    ServiceAdmin,
    ServicePavilionBudget,
} from '../../../../services/Service';
import LazyLoadingWithCard from '../../../../components/LazyLoadingWithCard';
import { Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ToggleBox from '../../../../components/ToggleBox';
import { AuthContext } from '../../../../context/AuthContext';

const StepConfirmation = () => {
    const { doFetch, response, loading, exception } = useFetch();
    const [responseStatus, setResponseStatus] = useState({
        title: '',
        message: '',
        status: '',
    });

    const {
        surgeon,
        setStep,
        prices,
        selectedPavilion,
        selectedProcedures,
        selectedEvent,
        selectedOtherInfo,
        selectedPatient,
        requestType,
        selectedSupplies,
        selectedSurgeonTeams,
        selectedAdditionalSurgeonTeams,
    } = useContext(PavilionReservationContext);

    const prevStep = () => {
        // if (requestType !== 'BLOCK') {
        //     setStep(STEP_REQUEST);
        // } else {
        //     setStep(STEP_SCHEDULE);
        // }
        setStep(STEP_TEAM_SELECTION)
    };

    const store = () => {
        const data = {
            pavilion_id: selectedPavilion ? selectedPavilion.id : null,
            start_date: selectedEvent.start,
            end_date: selectedEvent.end,
            request_type: requestType,
            is_hospitalized: selectedOtherInfo.is_hospitalized,
            time_surgeon: selectedOtherInfo.time_surgeon,
            hospitalized_days: selectedOtherInfo.hospitalized_days,
            room_type: selectedOtherInfo.room_type,
            require_anesthetist_staff:
                selectedOtherInfo.require_anesthetist_staff,
            latex_allergy: selectedOtherInfo.latex_allergy,
            other_allergies: selectedOtherInfo.other_allergies,
            surgical_instruments: selectedOtherInfo.surgical_instruments,
            special_clinical_supplies_equipment:
                selectedOtherInfo.special_clinical_supplies_equipment,
            other_observations: selectedOtherInfo.other_observations,
            clinical_samples_quantity:
                selectedOtherInfo.clinical_samples_quantity,
            price: prices,
            patient: selectedPatient,
            procedures: selectedProcedures,
            supplies: selectedSupplies,
            surgeon_team: selectedSurgeonTeams,
            surgeon: surgeon,
            surgeon_id: surgeon.id,
            additional_surgeon_team: selectedAdditionalSurgeonTeams,
        };

        doFetch(
            {
                url: `${ServiceAdmin.PAVILION_RESERVATION_REQUEST.STORE}`,
                method: 'post',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            },
            {
                onSuccess: (response) => {
                    setResponseStatus(response);
                },
                onError: (response) => {
                    setResponseStatus(response);
                },
                onFieldsValidation: (response) => {
                    Object.keys(response.data).map((error, index) => {
                        console.log(response.data[error][0]);
                    });
                    setResponseStatus(response);
                },
            }
        );
    };

    const storeBudget = () => {
        const data = {
            start_date: selectedEvent.start,
            end_date: selectedEvent.end,
            is_hospitalized: selectedOtherInfo.is_hospitalized,
            hospitalized_days: selectedOtherInfo.hospitalized_days,
            selectedSupplies: selectedSupplies,
            room_type: selectedOtherInfo.room_type,
            require_anesthetist_staff:
                selectedOtherInfo.require_anesthetist_staff,
            latex_allergy: selectedOtherInfo.latex_allergy,
            other_allergies: selectedOtherInfo.other_allergies,
            surgical_instruments: selectedOtherInfo.surgical_instruments,
            special_clinical_supplies_equipment:
                selectedOtherInfo.special_clinical_supplies_equipment,
            other_observations: selectedOtherInfo.other_observations,
            clinical_samples_quantity:
                selectedOtherInfo.clinical_samples_quantity,
            price: prices,
            patient: selectedPatient,
            surgeon: surgeon,
            surgeon_id: surgeon.id,
            procedures: selectedProcedures,
        };

        doFetch(
            {
                url: `${ServicePavilionBudget.STORE_OTHER_USER}`,
                method: 'post',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            },
            {
                onSuccess: (response) => {
                    downloadBudget(response.data.pavilion_budget.id);
                },
                onError: (response) => {
                    setResponseStatus(response);
                },
                onFieldsValidation: (response) => {
                    Object.keys(response.data).map((error, index) => {
                        console.log(response.data[error][0]);
                    });
                    setResponseStatus(response);
                },
            }
        );
    };

    const downloadBudget = (id) => {
        window.open(
            `${ServicePavilionBudget.DOWNLOAD}?pavilion_budget_id=${id}`,
            '_blank'
        );
    };

    return loading ? (
        <LazyLoadingWithCard height="calc(100vh -  410px)" />
    ) : (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box">
                <div className="row">
                    {responseStatus.status ? (
                        <div className="col-12">
                            <Alert
                                variant={
                                    responseStatus.status === 'success'
                                        ? 'success'
                                        : 'danger'
                                }
                            >
                                {responseStatus.status ===
                                    'fields_validation' ? (
                                    Object.keys(responseStatus.data).map(
                                        (error, index) => {
                                            return (
                                                <p>
                                                    {
                                                        responseStatus.data[
                                                        error
                                                        ][0]
                                                    }
                                                </p>
                                            );
                                        }
                                    )
                                ) : (
                                    <p className="mb-0">
                                        {responseStatus.message}
                                    </p>
                                )}
                            </Alert>
                        </div>
                    ) : null}

                    <div className="col-12">
                        {responseStatus.status !== 'success' ? (
                            <p className="card-text">
                                Si está de acuerdo con la información por favor
                                finalice la solicitud.
                            </p>
                        ) : null}
                        <div className="card-text">
                            Uso del pabellón{' '}
                            <b>
                                {selectedPavilion ? (
                                    <p>
                                        {' '}
                                        {selectedPavilion.code} -{' '}
                                        {selectedPavilion.name}
                                    </p>
                                ) : null}
                            </b>{' '}
                            para el día{' '}
                            <b>
                                {moment(selectedEvent.start).format(
                                    'DD-MM-YYYY'
                                )}
                            </b>{' '}
                            de las{' '}
                            <b>
                                {moment(selectedEvent.start).format('HH:mm:ss')}
                            </b>{' '}
                            hasta{' '}
                            <b>
                                {moment(selectedEvent.end).format('HH:mm:ss')}
                            </b>
                            , para el paciente{' '}
                            <b>
                            {
                                (() => {
                                    const parts = selectedPatient.first_name.trim().split(/\s+/);
                                    return parts.length === 1
                                    // Si solo hay un nombre, agrego apellidos
                                    ? [ 
                                        selectedPatient.first_name, 
                                        selectedPatient.last_name, 
                                        selectedPatient.second_last_name 
                                        ]
                                        .filter(Boolean)
                                        .join(' ')
                                    // Si es nombre compuesto, lo dejo tal cual
                                    : selectedPatient.first_name;
                                })()
                            }
                            </b>
                        </div>
                        <div className="row">
                            <div className="col">
                                <hr />
                                <div className="mb-3 h4 card-title">
                                    Resumen
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-8 offset-md-2">
                                <ResumeTable />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-12 text-right mt-4">
                {responseStatus.status !== 'success' ? (
                    <>
                        <button
                            className="btn btn-outline-primary me-3"
                            onClick={prevStep}
                        >
                            <i className="fa fa-chevron-left" /> Anterior
                        </button>
                        {/* 
                        <button
                            className="btn btn-primary mx-1"
                            onClick={storeBudget}
                        >
                            Descargar <i className="fa fa-download" />
                        </button> */}

                        <button className="btn btn-primary" onClick={store}>
                            Finalizar <i className="fa fa-chevron-right" />
                        </button>
                    </>
                ) : (
                    <Link className="btn btn-primary" to="/">
                        Salir <i className="fa fa-chevron-right" />
                    </Link>
                )}
            </div>
        </div>
    );
};

export default StepConfirmation;
