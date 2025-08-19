import React, { useContext, useEffect, useState } from 'react';
import {
    STEP_OTHER_INFO,
    STEP_PROCEDURE,
} from '../../../../context/PavilionReservation/data';
import toastr from 'toastr';
import LazyLoadingWithCard from '../../../../components/LazyLoadingWithCard';
import useFetch from '../../../../hooks/helpers/useFetch';
import { PavilionReservationContext } from '../../../../context/PavilionReservation';
import RutValidator from 'w2-rut-validator';
import {
    setCleanInputError,
    setInputError,
    formValidator,
} from '../../../../helpers/forms';
import { ServicePavilionReservation } from '../../../../services/Service';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from 'react-datepicker';
import es from 'date-fns/locale/es';

registerLocale('es', es);

const StepPatient = () => {
    const newDate = new Date();

    const { doFetch, response, loading, exception } = useFetch();

    const { setStep, selectedPatient, setSelectedPatient } = useContext(
        PavilionReservationContext
    );

    const [patient, setPatient] = useState({
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        // last_name: '',
        // second_last_name: '',
        email: '',
        address: '',
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: '',
    });

    useEffect(() => {
        if (selectedPatient) {
            setPatient(selectedPatient);
        }
    }, []);

    useEffect(() => {
        setSelectedPatient(patient);
    }, [patient]);

    const findByIdNumber = () => {
        if (!patient.id_number) {
            setPatient({
                id_number: '',
                id_number_type: 'RUT',
                first_name: '',
                // last_name: '',
                // second_last_name: '',
                email: '',
                address: '',
                phone_code: '+56',
                phone: '',
                contact_name: '',
                contact_phone_code: '+56',
                contact_phone: '',
                birthdate: '',
                age: '',
            });
            return;
        }

        doFetch(
            {
                url: `${ServicePavilionReservation.FIND_PATIENT_BY_ID_NUMBER}/?id_number=${patient.id_number}`,
                method: 'get',
            },
            {
                onSuccess: (response) => {
                    let { patient } = response.data;
                    const firstNameParts = patient.first_name.trim().split(/\s+/);
                  
                    if (firstNameParts.length === 1) {
                      // Primer nombre de una sola palabra: agregamos apellidos
                      patient.first_name = [
                        patient.first_name,
                        patient.last_name,
                        patient.second_last_name
                      ]
                        .filter(Boolean)
                        .join(' ');
                    }
                    // Si es compuesto (más de una palabra), dejamos patient.first_name tal cual
                  
                    setPatient(patient);
                  },
            }
        );
    };

    const patientOnChange = (e) => {
        setPatient({
            ...patient,
            [e.target.name]: e.target.value,
        });
    };

    const birthdateOnChange = (date) => {
        setPatient({
            ...patient,
            birthdate: date,
            age: moment().diff(date, 'years'),
        });
    };

    const calculateAge = (e) => {
        const age = e.target.value
            ? moment().diff(patient.birthdate, 'years')
            : '';
        setPatient({
            ...patient,
            age: age === 0 ? '0' : age,
        });
    };

    const RutFormat = (e) => {
        if (RutValidator.isValid(e.target.value)) {
            setPatient({
                ...patient,
                id_number: RutValidator.format(e.target.value),
            });
        }
    };

    const RutValidate = (e) => {
        if (e.target.value && !RutValidator.validate(e.target.value)) {
            setInputError(
                'id_number',
                'El RUT ingresado no es correcto, intentalo de nuevo.'
            );
            toastr.warning(
                'El RUT ingresado no es correcto, intentalo de nuevo.'
            );
            setPatient({
                ...patient,
                id_number: '',
            });
        } else {
            findByIdNumber();
        }
    };

    const prevStep = () => {
        setStep(STEP_PROCEDURE);
    };

    const nextStep = () => {
        if (selectedPatient) {
            let dataFormValidator = [];
            Object.entries(selectedPatient).forEach((itemPatient, key) => {
                dataFormValidator.push({
                    value: itemPatient[1],
                    key: itemPatient[0],
                    rules: [],
                });

                if (
                    itemPatient[0] === 'allergies' ||
                    itemPatient[0] === 'age' ||
                    itemPatient[0] === 'birthdate' ||
                    itemPatient[0] === 'phone' ||
                    itemPatient[0] === 'contact_name' ||
                    itemPatient[0] === 'contact_phone' ||
                    itemPatient[0] === 'last_name' ||
                    itemPatient[0] === 'second_last_name'
                ) {
                    return;
                }
                dataFormValidator[key].rules.push({
                    required: 'El dato es requerido',
                });

                if (itemPatient[0] === 'phone') {
                    dataFormValidator[key].rules.push({
                        number: 'El teléfono debe ser numérico',
                    });
                }
                if (itemPatient[0] === 'contact_phone') {
                    dataFormValidator[key].rules.push({
                        number: 'El teléfono del contacto debe ser numérico',
                    });
                }
            });

            let validator = formValidator(dataFormValidator);

            if (!validator.isValid) {
                validator.errors.forEach((error) => {
                    setInputError(error.key, error.message);
                });
                return;
            }

            setStep(STEP_OTHER_INFO);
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
                            <label htmlFor="id_number" className="form-label">
                                RUT
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="id_number"
                                name="id_number"
                                value={patient.id_number}
                                onChange={RutFormat}
                                onBlur={RutValidate}
                                onFocus={setCleanInputError}
                                placeholder="RUT del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label htmlFor="first_name" className="form-label">
                                Nombre Completo
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="first_name"
                                name="first_name"
                                value={patient.first_name}
                                onChange={patientOnChange}
                                onFocus={setCleanInputError}
                                placeholder="Nombres del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>

                    {/* <div className="col-md-4">
                        <div className="mb-3">
                            <label htmlFor="last_name" className="form-label">
                                Apellido Paterno
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="last_name"
                                name="last_name"
                                value={patient.last_name}
                                onChange={patientOnChange}
                                onFocus={setCleanInputError}
                                placeholder="Apellido paterno del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="second_last_name"
                                className="form-label"
                            >
                                Apellido Materno
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="second_last_name"
                                name="second_last_name"
                                value={patient.second_last_name}
                                onChange={patientOnChange}
                                onFocus={setCleanInputError}
                                placeholder="Apellido materno del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div> */}
                </div>

                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label htmlFor="birthdate" className="form-label">
                                F. de Nacimiento{' '}
                                {patient.age ? `(${patient.age} años)` : ''}
                            </label>
                            <DatePicker
                                autoComplete="off"
                                maxDate={newDate}
                                dateFormat="dd/MM/yyyy"
                                locale="es"
                                name="birthdate"
                                id="birthdate"
                                selected={
                                    patient.birthdate
                                        ? new Date(
                                              String(patient.birthdate).length >
                                              11
                                                  ? patient.birthdate
                                                  : patient.birthdate +
                                                    'T00:00:00'
                                          )
                                        : ''
                                }
                                popperPlacement="right"
                                placeholderText="Fecha de nacimiento del paciente"
                                onChange={birthdateOnChange}
                                className="form-control"
                                onFocus={setCleanInputError}
                                onBlur={calculateAge}
                                showYearDropdown
                                yearDropdownItemNumber={100}
                                scrollableYearDropdown
                            />
                            {/* <input */}
                            {/*    type="date" */}
                            {/*    className="form-control" */}
                            {/*    id="birthdate" */}
                            {/*    name="birthdate" */}
                            {/*    value={patient.birthdate} */}
                            {/*    onChange={patientOnChange} */}
                            {/*    onBlur={calculateAge} */}
                            {/*    max={moment().format('YYYY-MM-DD')} */}
                            {/*    placeholder="Fecha de nacimiento del paciente" */}
                            {/* /> */}
                            <div className="invalid-feedback" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="mb-3">
                            <label htmlFor="phone" className="form-label">
                                Teléfono
                            </label>
                            <div className="input-group">
                                <span
                                    className="input-group-text"
                                    id="basic-addon1"
                                >
                                    {patient.phone_code}
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="phone"
                                    name="phone"
                                    value={patient.phone}
                                    onChange={patientOnChange}
                                    onFocus={setCleanInputError}
                                    placeholder="Teléfono del paciente"
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">
                                Email
                            </label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                name="email"
                                value={patient.email}
                                onChange={patientOnChange}
                                onFocus={setCleanInputError}
                                placeholder="Email del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12">
                        <div className="mb-3">
                            <label htmlFor="address" className="form-label">
                                Dirección
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="address"
                                name="address"
                                value={patient.address}
                                onChange={patientOnChange}
                                onFocus={setCleanInputError}
                                placeholder="Dirección del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col">
                        <hr />
                        <div className="mb-3 h4 card-title">
                            Datos del contacto paciente
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="contact_name"
                                className="form-label"
                            >
                                Nombre del Contacto
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                id="contact_name"
                                name="contact_name"
                                value={patient.contact_name}
                                onChange={patientOnChange}
                                onFocus={setCleanInputError}
                                placeholder="Nombre del contacto del paciente"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="mb-3">
                            <label
                                htmlFor="contact_phone"
                                className="form-label"
                            >
                                Teléfono del Contacto
                            </label>
                            <div className="input-group">
                                <span
                                    className="input-group-text"
                                    id="basic-addon1"
                                >
                                    {patient.contact_phone_code}
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="contact_phone"
                                    name="contact_phone"
                                    value={patient.contact_phone}
                                    onChange={patientOnChange}
                                    onFocus={setCleanInputError}
                                    placeholder="Teléfono del contacto del  paciente"
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>
                </div>

                {/*<div className="row">*/}
                {/*    <div className="col">*/}
                {/*        <hr/>*/}
                {/*        <div className="mb-3 h4 card-title">Datos Adicionales</div>*/}
                {/*    </div>*/}
                {/*</div>*/}

                {/*<div className="row">*/}
                {/*    <div className="col-md-12">*/}
                {/*        <div className="mb-3">*/}
                {/*            <label htmlFor="allergies"*/}
                {/*                   className="form-label"*/}
                {/*            >Alergias</label>*/}
                {/*            <textarea*/}
                {/*                className="form-control"*/}
                {/*                id="allergies"*/}
                {/*                name="allergies"*/}
                {/*                value={patient.allergies}*/}
                {/*                onChange={patientOnChange}*/}
                {/*                placeholder="Alergias del paciente"*/}
                {/*                rows={3}*/}
                {/*                style={{resize: 'none'}}*/}
                {/*            />*/}
                {/*            <div className="invalid-feedback"/>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}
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

export default StepPatient;
