import React, { useContext, useEffect, useState } from 'react';
import useFetch from '../../../../../hooks/helpers/useFetch';
import LazyLoadingWithCard from '../../../../../components/LazyLoadingWithCard';
import {
    STEP_PATIENT,
    STEP_TEAM_SELECTION,
    STEP_PROCEDURE,
} from '../../../../../context/Admin/PavilionReservationRequest/data';
import { PavilionReservationRequestContext } from '../../../../../context/Admin/PavilionReservationRequest';
import toastr from 'toastr';
import useClinicalSamples from '../../../../../hooks/useClinicalSample';

const StepOtherInfo = () => {
    const { loading } = useFetch();

    const {
        setStep,
        selectedRoom,
        setSelectedRoom,
        selectedOtherInfo,
        setSelectedOtherInfo,
        getRangeTimeBockSurgeon,
        selectedProcedures,
    } = useContext(PavilionReservationRequestContext);
    const { getClinicalSamples, clinicalSamples } = useClinicalSamples();

    const [otherInfo, setOtherInfo] = useState(selectedOtherInfo);

    useEffect(() => {
        getClinicalSamples(selectedProcedures);
        if (selectedOtherInfo) {
            setOtherInfo(selectedOtherInfo);
        }
    }, []);

    useEffect(() => {
        getClinicalSamples(selectedProcedures);
        
        if (selectedOtherInfo) {
            setOtherInfo(selectedOtherInfo);
        } else {
            // Si no hay selectedOtherInfo, crear uno con valores por defecto
            const defaultOtherInfo = {
                time_surgeon: '',
                require_anesthetist_staff: 0,
                is_biopsia: 0,
                clinical_samples_quantity: 0,
                is_hospitalized: 0,
                hospitalized_days: 0,
                room_type: '',
                latex_allergy: 0,
                other_allergies: '',
                surgical_instruments: '',
                special_clinical_supplies_equipment: '',
                other_observations: ''
            };
            
            setSelectedOtherInfo(defaultOtherInfo);
            setOtherInfo(defaultOtherInfo);
        }
    }, [selectedProcedures]);

    // Nuevo useEffect para sincronizar automáticamente el valor del selector
    useEffect(() => {
        const timeOptions = getRangeTimeBockSurgeon();
        
        if (timeOptions.length > 0 && otherInfo) {
            // Si otherInfo.time_surgeon está vacío o no está en las opciones disponibles
            if (!otherInfo.time_surgeon || !timeOptions.includes(otherInfo.time_surgeon)) {
                // Tomar el primer valor de las opciones (que es el valor por defecto correcto)
                const defaultTime = timeOptions[0];
                
                // Actualizar tanto el estado local como el contexto
                const updatedOtherInfo = {
                    ...otherInfo,
                    time_surgeon: defaultTime
                };
                
                setOtherInfo(updatedOtherInfo);
                setSelectedOtherInfo(updatedOtherInfo);
            } else if (otherInfo.time_surgeon && timeOptions.includes(otherInfo.time_surgeon)) {
                // Si ya tiene un valor válido, asegurarse de que esté en el contexto
                setSelectedOtherInfo(otherInfo);
            }
        }
    }, [otherInfo, selectedProcedures]); // Dependencias: otherInfo y selectedProcedures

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
            const updatedInfo = {
                ...otherInfo,
                ['room_type']: e.target.value == 1 ? 'SHARED' : '',
                ['hospitalized_days']: e.target.value == 1 ? 1 : 0,
                [e.target.name]: e.target.value,
            };

            setOtherInfo(updatedInfo);
            setSelectedOtherInfo(updatedInfo);
        } else {
            const updatedInfo = {
                ...otherInfo,
                [e.target.name]: e.target.value,
            };
            
            setOtherInfo(updatedInfo);
            setSelectedOtherInfo(updatedInfo);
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
            setStep(STEP_TEAM_SELECTION);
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
                                value={otherInfo?.time_surgeon || ''}
                                onChange={otherInfoOnChange}
                                placeholder=""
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
                {/* Resto del componente permanece igual */}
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
                                        value={Number(
                                            otherInfo.hospitalized_days
                                        )}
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
                </div>

                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="latex_allergy"
                                className="form-label"
                            >
                                Alergia al Látex
                            </label>
                            <select
                                className="form-control form-select"
                                id="latex_allergy"
                                name="latex_allergy"
                                value={otherInfo.latex_allergy}
                                onChange={otherInfoOnChange}
                                placeholder="Alergia al Látex"
                            >
                                <option value="0">NO</option>
                                <option value="1">SI</option>
                            </select>
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12">
                        <div className="mb-3">
                            <label
                                htmlFor="other_allergies"
                                className="form-label"
                            >
                                Otras Alergias
                            </label>
                            <textarea
                                className="form-control"
                                id="other_allergies"
                                name="other_allergies"
                                value={otherInfo.other_allergies}
                                onChange={otherInfoOnChange}
                                placeholder="Alergias del paciente"
                                rows={3}
                                style={{ resize: 'none' }}
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <div className="mb-3">
                            <label
                                htmlFor="surgical_instruments"
                                className="form-label"
                            >
                                Requerimiento específico de instrumental
                                quirúrgico solicitado a la clinica
                            </label>
                            <textarea
                                className="form-control"
                                id="surgical_instruments"
                                name="surgical_instruments"
                                value={otherInfo.surgical_instruments}
                                onChange={otherInfoOnChange}
                                placeholder="Requerimiento específico de instrumental quirúrgico solicitado a la clinica"
                                rows={3}
                                style={{ resize: 'none' }}
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <div className="mb-3">
                            <label
                                htmlFor="special_clinical_supplies_equipment"
                                className="form-label"
                            >
                                Requerimientos Especiales de Insumos Clínicos
                                y/o Equipos
                            </label>
                            <textarea
                                className="form-control"
                                id="special_clinical_supplies_equipment"
                                name="special_clinical_supplies_equipment"
                                value={
                                    otherInfo.special_clinical_supplies_equipment
                                }
                                onChange={otherInfoOnChange}
                                placeholder="Requerimientos Especiales de Insumos Clínicos y/o Equipos"
                                rows={3}
                                style={{ resize: 'none' }}
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12">
                        <div className="mb-3">
                            <label
                                htmlFor="other_observations"
                                className="form-label"
                            >
                                Otras Observaciones
                            </label>
                            <textarea
                                className="form-control"
                                id="other_observations"
                                name="other_observations"
                                value={otherInfo.other_observations}
                                onChange={otherInfoOnChange}
                                placeholder="Otras Observaciones"
                                rows={3}
                                style={{ resize: 'none' }}
                            />
                            <div className="invalid-feedback" />
                        </div>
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