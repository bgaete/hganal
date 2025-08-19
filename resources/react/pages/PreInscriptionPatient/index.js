import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PreInscriptionPatient from './PreInscriptionPatient';
import usePatientReceptionPreInscription from '../../hooks/usePatientReceptionPreInscription';
import LazyLoading from '../../components/LazyLoading';
import AuthLayout from '../Auth/components/AuthLayout';
import logoDarkFull from '../../assets/images/logos/logo-dark-full.svg';

const RecoveryPassword = () => {
    const { token } = useParams();

    const {
        loadingPavilionReceptionByToken,
        getPavilionReservationByToken,
        pavilionReservationsReception,
    } = usePatientReceptionPreInscription();

    const getData = () => {
        getPavilionReservationByToken(token);
    };

    useEffect(() => {
        getData();
    }, []);

    return (
        <div className="container">
            <div className="row justify-content-center vh-100">
                <div className="col-12 my-auto">
                    <div className="card my-auto">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-12 px-5 py-3 text-center">
                                    <img
                                        src={logoDarkFull}
                                        alt="Clínica huinganal"
                                        width="200px"
                                    />
                                </div>
                                <div className="col-12">
                                    <hr />
                                </div>
                                <div className="col-12">
                                    {loadingPavilionReceptionByToken ? (
                                        <LazyLoading height={300} />
                                    ) : pavilionReservationsReception ? (
                                        pavilionReservationsReception.patient_reception &&
                                        pavilionReservationsReception
                                            .patient_reception
                                            .pre_inscription_date_at ? (
                                            <>
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="panel panel-cart mb-3">
                                                            <div className="panel-body">
                                                                <div className="text-center">
                                                                    <h2 className="font-inter font-36 lh-34 bold color-F70000 pb-4">
                                                                        Gracias,
                                                                        ya
                                                                        tenemos
                                                                        tus
                                                                        datos
                                                                        registrados
                                                                        para la
                                                                        operación.
                                                                    </h2>
                                                                    <p className="font-inter font-14 regular color-000000">
                                                                        Si
                                                                        tienes
                                                                        alguna
                                                                        pregunta,
                                                                        no dudes
                                                                        en
                                                                        contactarnos.
                                                                        Muchas
                                                                        gracias.
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <PreInscriptionPatient
                                                pavilionReservation={
                                                    pavilionReservationsReception
                                                }
                                                index={getData}
                                            />
                                        )
                                    ) : (
                                        <>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="panel panel-cart mb-3">
                                                        <div className="panel-body">
                                                            <div className="text-center">
                                                                <h2 className="font-inter font-36 lh-34 bold color-F70000 pb-4">
                                                                    Link
                                                                    Inválido
                                                                </h2>
                                                                <p className="font-inter font-14 regular color-000000">
                                                                    El link no
                                                                    es válido o
                                                                    ya ha
                                                                    caducado
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecoveryPassword;
