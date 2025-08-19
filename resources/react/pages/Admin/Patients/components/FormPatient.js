import React, { useEffect,useState } from 'react';
import { setCleanInputError, setInputError } from '../../../../helpers/forms';
import RutValidator from 'w2-rut-validator';
import toastr from 'toastr';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from 'react-datepicker';
import { ServicePavilionBudget } from '../../../../services/Service';
import useFetch from '../../../../hooks/helpers/useFetch';
import es from 'date-fns/locale/es';

registerLocale('es', es);

const FormPatient = ({ data, setData, formId, showInputPassword = false }) => {
    const newDate = new Date();
    const { doFetch, response, loading } = useFetch();
    const [previousIdNumber, setPreviousIdNumber] = useState(null);

    useEffect(() => {
        if (data) {
            const fullName = `${data.first_name}${data.last_name ? ' ' + data.last_name : ''}${data.second_last_name ? ' ' + data.second_last_name : ''}${data.third_last_name ? ' ' + data.third_last_name : ''}`;
            
            setData({
                ...data,
                full_name: data.full_name || fullName, 
            });
        }
    }, []); 

    useEffect(() => {
        if (data.id_number && data.id_number !== previousIdNumber) {
            setPreviousIdNumber(data.id_number);
            fetchPatientData();
        }
    }, [data.id_number]);

    // Consulta los datos del paciente por RUT
    const fetchPatientData = () => {
        doFetch(
            {
                url: `${ServicePavilionBudget.FIND_PATIENT_BY_ID_NUMBER}/?id_number=${data.id_number}`,
                method: 'get',
            },
            {
                onSuccess: (response) => {
                    let patientData = response.data.patient;
                    setData(patientData); 
                },
                onError: () => {
                    toastr.error("No se encontró un paciente con este RUT.");
                }
            }
        );
    };

    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const RutFormat = (e) => {
        if (RutValidator.isValid(e.target.value)) {
            setData({
                ...data,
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
            setData({
                ...data,
                id_number: '',
            });
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData({
            ...data,
            [name]: value,
        });
    };

    const birthdateOnChange = (date) => {
        setData({
            ...data,
            birthdate: date,
            age: moment().diff(date, 'years'),
        });
    };

    const calculateAge = (e) => {
        const age = e.target.value
            ? moment().diff(data.birthdate, 'years')
            : '';
        setData({
            ...data,
            age: age === 0 ? '0' : age,
        });
    };

    return (
        <form
            id={formId}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
            }}
        >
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
                                value={data.id_number}
                                onChange={RutFormat}
                                onBlur={RutValidate}
                                onFocus={setCleanInputError}
                                placeholder="Número de documento"
                            />
                        </div>
                    </div>
                </div>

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
                                value=                            
                                {
                                    (() => {
                                        const parts = data.first_name.trim().split(/\s+/);
                                        return parts.length === 1
                                        // Si solo hay un nombre, agrego apellidos
                                        ? [ 
                                            data.first_name, 
                                            data.last_name, 
                                            data.second_last_name 
                                            ]
                                            .filter(Boolean)
                                            .join(' ')
                                        // Si es nombre compuesto, lo dejo tal cual
                                        : data.first_name;
                                    })()
                                }
                                onChange={handleChange}
                                placeholder="Nombre y Apellidos del paciente"
                            />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="birthdate" className="form-label">
                                Fecha de Nacimiento {data.age ? `(${data.age} años)` : ''}
                            </label>
                            <DatePicker
                                autoComplete="off"
                                maxDate={newDate}
                                dateFormat="dd/MM/yyyy"
                                locale="es"
                                name="birthdate"
                                id="birthdate"
                                selected={
                                    data.birthdate
                                        ? new Date(data.birthdate)
                                        : null
                                }
                                className="form-control"
                                onChange={(date) => setData({
                                    ...data,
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
                                value={data.phone}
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
                                value={data.email}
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
                                value={data.address}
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
                                value={data.contact_name}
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
                                value={data.contact_phone}
                                onChange={handleChange}
                                placeholder="Teléfono del contacto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormPatient;
