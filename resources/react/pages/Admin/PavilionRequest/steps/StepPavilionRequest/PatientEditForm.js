import React, { useEffect, useState } from 'react';
import toastr from 'toastr';
import RutValidator from 'w2-rut-validator';
import useFetch from '../../../../../hooks/helpers/useFetch';
import moment from 'moment';
import { ServicePavilionBudget } from '../../../../../services/Service';
import DatePicker from 'react-datepicker';
import {
    setCleanInputError,
    setInputError,
} from '../../../../../helpers/forms';

const PatientEditForm = ({ patient, setPatient }) => {
    const newDate = new Date();
    const { doFetch, response, loading } = useFetch();
    const [previousIdNumber, setPreviousIdNumber] = useState(null);
    const [notFound, setNotFound] = useState(false);
   
    const [manualEntry, setManualEntry] = useState(false);

    const clearPatientData = () => {
    
        setPatient({
            ...patient,
            id_number: '',
            first_name: '',
            last_name: '',
            second_last_name: '',
            email: '',
            address: '',
            phone: '',
            birthdate: null,
            age: '',
            contact_name: '',
            contact_phone: '',
        });
    };
    
    useEffect(() => {
        if (
            patient.id_number && 
            patient.id_number !== previousIdNumber && 
            patient.id_number.length >= 12 &&
            !manualEntry
        ) {
            setPreviousIdNumber(patient.id_number);
            fetchPatientData();
        }
    }, [patient.id_number]);

    const fetchPatientData = () => {
        if (patient.id_number.length >= 12) {
            doFetch(
                {
                    url: `${ServicePavilionBudget.FIND_PATIENT_BY_ID_NUMBER}/?id_number=${patient.id_number}`,
                    method: 'get',
                },
                {
                    onSuccess: (response) => {
                        let patientData = response.data.patient;
                        setPatient(patientData);
                        setNotFound(false);
                        setManualEntry(false);
                    },
                    onError: () => {
                        setNotFound(true);
                        setManualEntry(true);
                        clearPatientData();
                    }
                }
            );
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPatient({
            ...patient,
            [name]: value,
        });
    };

    const RutFormat = (e) => {
        const formattedRut = e.target.value;
        if (RutValidator.isValid(formattedRut)) {
            setPatient({
                ...patient,
                id_number: RutValidator.format(formattedRut),
            });
        } else {
        
            setPatient({
                ...patient,
                id_number: formattedRut,
            });
        }
    };

    const RutValidate = (e) => {
        const rutValue = e.target.value;
        if (rutValue && !RutValidator.validate(rutValue)) {
            setInputError('id_number', 'El RUT ingresado no es válido.');
            setManualEntry(true);
            setNotFound(true);
            clearPatientData();
        }
    };

    const enableManualEntry = () => {
        setManualEntry(true);
        setNotFound(true);
        clearPatientData();
    };

    const handleBirthdateChange = (date) => {
        setPatient((prevState) => ({
            ...prevState,
            birthdate: date,
            age: date ? moment().diff(date, 'years') : '',
        }));
    };

    return (
        <div className="col-md-12 mt-3">
            <div className="row">
                <div className="col-md-4">
                    <div className="mb-3">
                        <label htmlFor="id_number" className="form-label">
                            Documento de Identidad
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
                            placeholder="Número de documento"
                        />
                    </div>
                </div>
            </div>

            {notFound && (
                <div className="alert alert-warning">
                    No se encontró un paciente con este RUT. Puede ingresar los datos manualmente.
                </div>
            )}

            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="first_name" className="form-label">
                            Nombres
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="first_name"
                            name="first_name"
                            value={patient.first_name || ''}
                            onChange={handleChange}
                            placeholder="Nombres del paciente"
                        />
                    </div>
                </div>
                <div className="col-md-6">
                
                    <div className="mb-3">
                        <label htmlFor="birthdate" className="form-label">
                            Fecha de Nacimiento {patient.age ? `(${patient.age} años)` : ''}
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
                                    ? new Date(patient.birthdate)
                                    : null
                            }
                            className="form-control"
                            onChange={(date) => setPatient({
                                ...patient,
                                birthdate: date,
                                age: moment().diff(date, 'years'),
                            })}
                            showYearDropdown
                            scrollableYearDropdown
                        />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="phone" className="form-label">
                            Teléfono
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="phone"
                            name="phone"
                            value={patient.phone || ''}
                            onChange={handleChange}
                            placeholder="Teléfono del paciente"
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            value={patient.email || ''}
                            onChange={handleChange}
                            placeholder="Correo electrónico"
                        />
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
                            value={patient.address || ''}
                            onChange={handleChange}
                            placeholder="Dirección del paciente"
                        />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="contact_name" className="form-label">
                            Nombre del Contacto
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="contact_name"
                            name="contact_name"
                            value={patient.contact_name || ''}
                            onChange={handleChange}
                            placeholder="Nombre del contacto"
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="contact_phone" className="form-label">
                            Teléfono del Contacto
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="contact_phone"
                            name="contact_phone"
                            value={patient.contact_phone || ''}
                            onChange={handleChange}
                            placeholder="Teléfono del contacto"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientEditForm;