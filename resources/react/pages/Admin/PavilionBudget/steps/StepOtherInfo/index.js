import React, { useContext, useEffect, useState } from 'react';
import useFetch from '../../../../../hooks/helpers/useFetch';
import LazyLoadingWithCard from '../../../../../components/LazyLoadingWithCard';
import { STEP_PROCEDURE } from '../../../../../context/PavilionBudget/data';
import { PavilionBudgetContext } from '../../../../../context/PavilionBudget';
import toastr from 'toastr';
import useClinicalSamples from '../../../../../hooks/useClinicalSample';
import { STEP_CONFIRMATION } from '../../../../../context/Admin/PavilionReservationRequest/data';

const StepOtherInfo = () => {
    const { doFetch, response, loading, exception } = useFetch();

    const {
        setStep,
        selectedRoom,
        setSelectedRoom,
        selectedProcedures,
        selectedOtherInfo,
        setSelectedOtherInfo,
        getRangeTimeBockSurgeon,
    } = useContext(PavilionBudgetContext);
    const { getClinicalSamples, clinicalSamples } = useClinicalSamples();

    const otherInfoDefault = {
        require_anesthetist_staff: 0,
        time_surgeon: '01:00',
        latex_allergy: 0,
        is_hospitalized: 0,
        hospitalized_days: 0,
        is_biopsia: 0,
        clinical_samples_quantity: 0,
        room_type: '',
    };

    const [otherInfo, setOtherInfo] = useState(selectedOtherInfo);

    useEffect(() => {
        getClinicalSamples(selectedProcedures);

        if (selectedOtherInfo) {
            setOtherInfo(selectedOtherInfo);
        }
    }, []);

    const otherInfoOnChange = (e) => {

        if (e.target.name === 'is_biopsia') {
            if (e.target.value == 0 && clinicalSamples > 0) {
                toastr.error(`No se puede desactivar la biopsia, ya que tiene un minimo de ${clinicalSamples} muestras clínicas`);
                return;
            }
        }

        if(e.target.name === 'clinical_samples_quantity'){
            if(e.target.value < clinicalSamples){
                toastr.error(`La cantidad mínima de muestras clínicas es ${clinicalSamples}`);
                return;
            }
        }

        if (e.target.name === 'is_hospitalized') {
            setSelectedOtherInfo({
                ...otherInfo,
                ['room_type']: e.target.value == 1 ? 'SHARED' : '',
                ['hospitalized_days']: e.target.value == 1 ? 1 : 0,
                [e.target.name]: e.target.value,
            });

            setOtherInfo({
                ...otherInfo,
                ['room_type']: e.target.value == 1 ? 'SHARED' : '',
                ['hospitalized_days']: e.target.value == 1 ? 1 : 0,
                [e.target.name]: e.target.value,
            });
        } else {
            setOtherInfo({
                ...otherInfo,
                [e.target.name]: e.target.value,
            });
            setSelectedOtherInfo({
                ...otherInfo,
                [e.target.name]: e.target.value,
            });
        }

        if (e.target.name === 'room_type') {
            setSelectedRoom(e.target.value);
        }
    };

    useEffect(() => {
        if (otherInfo.is_biopsia == 0) {
            otherInfo.clinical_samples_quantity = 0;
        } else if (otherInfo.clinical_samples_quantity == 0) {
            otherInfo.clinical_samples_quantity = clinicalSamples;
        }
        if (otherInfo.is_hospitalized == 1) {
            toastr.warning(
                'Al menos un procedimiento requiere hospitalización'
            );
        }
    }, [otherInfo]);

    const prevStep = () => {
        setStep(STEP_PROCEDURE);
    };

    const nextStep = () => {
        if (otherInfo) {
            setStep(STEP_CONFIRMATION);
        } else {
            toastr.info(`Por favor ingrese los datos del paciente.`);
        }
    };

    return loading ? (
        <LazyLoadingWithCard height="calc(100vh -  410px)" />
    ) : (
        <div className="row" style={{ height: 'calc(100vh -  346px)' }}>
            <div className="col-md-12 pavilion-schedule-scroll-box">
                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="hour_surgeon"
                                className="form-label"
                            >
                                Tiempo requerido para el procedimiento
                            </label>
                            <select
                                className="form-control form-select"
                                id="time_surgeon"
                                name="time_surgeon"
                                value={otherInfo.time_surgeon}
                                onChange={otherInfoOnChange}
                                placeholder="Requiere anestesista de staff"
                            >
                                {getRangeTimeBockSurgeon().map((time) => {
                                    return (
                                        <option key={time} value={time}>
                                            {time}
                                        </option>
                                    );
                                })}
                            </select>
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="require_anesthetist_staff"
                                className="form-label"
                            >
                                Requiere anestesista de staff
                            </label>
                            <select
                                className="form-control form-select"
                                id="require_anesthetist_staff"
                                name="require_anesthetist_staff"
                                value={otherInfo.require_anesthetist_staff}
                                onChange={otherInfoOnChange}
                                placeholder="Requiere anestesista de staff"
                            >
                                <option value="0">NO</option>
                                <option value="1">SI</option>
                            </select>
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="is_hospitalized"
                                className="form-label"
                            >
                                Requiere Hospitalización
                            </label>
                            <select
                                className="form-control form-select"
                                id="is_hospitalized"
                                name="is_hospitalized"
                                value={otherInfo.is_hospitalized}
                                onChange={otherInfoOnChange}
                                placeholder="Requiere Hospitalización"
                            >
                                <option value="0">NO</option>
                                <option value="1">SI</option>
                            </select>
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                    {otherInfo.is_hospitalized == 1 ? (
                        <>
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="hospitalized_days"
                                        className="form-label"
                                    >
                                        Noches de Hospitalización
                                    </label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        id="hospitalized_days"
                                        name="hospitalized_days"
                                        value={otherInfo.hospitalized_days}
                                        onChange={otherInfoOnChange}
                                        placeholder="Cantidad de Noches de Hospitalización"
                                    />
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="mb-3">
                                    <label
                                        htmlFor="room_type"
                                        className="form-label"
                                    >
                                        Tipo de Habitación
                                    </label>
                                    <select
                                        className="form-control form-select"
                                        required
                                        id="room_type"
                                        name="room_type"
                                        value={otherInfo.room_type}
                                        onChange={otherInfoOnChange}
                                        placeholder="Requiere Hospitalización"
                                    >
                                        <option value="INDIVIDUAL">
                                            Individual
                                        </option>
                                        <option value="SHARED">
                                            Compartida
                                        </option>
                                    </select>
                                    <div className="invalid-feedback" />
                                </div>
                            </div>
                        </>
                    ) : null}
                    <div className="row">
                        <div className="col-md-4">
                            <div className="mb-3">
                                <label
                                    htmlFor="is_hospitalized"
                                    className="form-label"
                                >
                                    Requiere Biopsia
                                </label>
                                <select
                                    className="form-control form-select"
                                    id="is_biopsia"
                                    name="is_biopsia"
                                    value={otherInfo.is_biopsia}
                                    onChange={otherInfoOnChange}
                                    placeholder="Requiere Bipsia"
                                >
                                    <option value="0">NO</option>
                                    <option value="1">SI</option>
                                </select>
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                        {otherInfo.is_biopsia == 1 ? (
                            <>
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label
                                            htmlFor="clinical_samples_quantity"
                                            className="form-label"
                                        >
                                            Cantidad de muestras
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="clinical_samples_quantity"
                                            name="clinical_samples_quantity"
                                            value={
                                                otherInfo.clinical_samples_quantity
                                            }
                                            onChange={otherInfoOnChange}
                                            placeholder="Cantidad de muestras"
                                            min={clinicalSamples}
                                        />
                                        <div className="invalid-feedback" />
                                    </div>
                                </div>
                            </>
                        ) : null}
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

export default StepOtherInfo;
