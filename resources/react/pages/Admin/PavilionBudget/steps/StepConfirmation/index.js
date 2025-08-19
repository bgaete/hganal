import React, { useContext, useEffect, useState } from 'react';
import { PavilionBudgetContext } from '../../../../../context/PavilionBudget';
import useFetch from '../../../../../hooks/helpers/useFetch';
import ResumeTable from './ResumeTable';
import { ServicePavilionBudget } from '../../../../../services/Service';
import LazyLoadingWithCard from '../../../../../components/LazyLoadingWithCard';
import { Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { STEP_OTHER_INFO } from '../../../../../context/Admin/PavilionReservationRequest/data';

const StepConfirmation = () => {
    const { doFetch, loading } = useFetch();
    const [responseStatus, setResponseStatus] = useState({
        title: '',
        message: '',
        status: '',
    });

    const [budgetGenerated, setBudgetGenerated] = useState(false);
    const [pavilionBudget, setPavilionBudget] = useState(null);

    const {
        setStep,
        prices,
        selectedProcedures,
        selectedEvent,
        selectedOtherInfo,
        selectedPatient,
        selectedSupplies,
        selectedSurgeon,
    } = useContext(PavilionBudgetContext);

    const prevStep = () => {
        setStep(STEP_OTHER_INFO);
    };

    const storeBudget = () => {
        const data = {
            start_date: selectedEvent ? selectedEvent.start : null,
            end_date: selectedEvent ? selectedEvent.end : null,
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
            clinical_samples_quantity:
                selectedOtherInfo.clinical_samples_quantity,
            other_observations: selectedOtherInfo.other_observations,
            price: prices,
            patient: selectedPatient,
            selectedSupplies: selectedSupplies,
            surgeon: selectedSurgeon,
            procedures: selectedProcedures,
        };

        doFetch(
            {
                url: `${ServicePavilionBudget.STORE}`,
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
                    setBudgetGenerated(true);
                    setPavilionBudget(response.data.pavilion_budget);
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

    const downloadBudget = () => {
        window.open(
            `${ServicePavilionBudget.DOWNLOAD}?pavilion_budget_id=${pavilionBudget.id}`,
            '_blank'
        );
    };

    const sendEmail = () => {
        doFetch(
            {
                url: `${ServicePavilionBudget.SEND_EMAIL}`,
                method: 'post',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    pavilion_budget_id: pavilionBudget.id,
                }),
            },
            {
                onSuccess: (response) => {
                    toastr.success(response.data.message);
                },
                onError: (response) => {
                    toastr.error(response.data.message);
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
                            Presupuesto, para el paciente{' '}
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
                        <button
                            className="btn btn-primary"
                            onClick={storeBudget}
                        >
                            Generar presupuesto{' '}
                            <i className="fa fa-chevron-right" />
                        </button>
                    </>
                ) : (
                    <>
                        {budgetGenerated ? (
                            <>
                                <button
                                    className="btn btn-primary mx-1"
                                    onClick={sendEmail}
                                >
                                    Enviar Email{' '}
                                    <i className="fa fa-envelope" />
                                </button>
                                <button
                                    className="btn btn-primary mx-1"
                                    onClick={downloadBudget}
                                >
                                    Descargar <i className="fa fa-download" />
                                </button>
                            </>
                        ) : null}
                        <Link className="btn btn-primary" to="/">
                            Salir <i className="fa fa-chevron-right" />
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default StepConfirmation;
