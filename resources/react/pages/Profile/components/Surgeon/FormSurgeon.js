import React, { useEffect, useState } from 'react';
import { setCleanInputError, setInputError } from '../../../../helpers/forms';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import RutValidator from 'w2-rut-validator';
import toastr from 'toastr';
import { Form } from 'react-bootstrap';
import useClinic from '../../../../hooks/useClinic';
import { set } from 'date-fns';

const FormSurgeon = ({ data, setData, formId, showInputPassword = false }) => {
    const newDate = new Date();
    const [image, setImage] = useState(
        data.photo
            ? data.photo
            : 'https://www.bac-dall.com.ar/Temp/App_WebSite/App_PictureFiles/Items/TRAJE-AZU-L_800.jpg'
    );

    const { clinics, getClinics, fetchPavilions } = useClinic();
    const [loadingClinics, setLoadingClinics] = useState(true);
    

    useEffect(() => {
        const fetchClinics = async () => {
            try {
                await getClinics();
            } catch (error) {
                console.error('Error fetching clinics:', error);
                toastr.error('No se pudieron cargar las clínicas.');
            } finally {
                setLoadingClinics(false);
            }
        };
        fetchClinics();
    }, [getClinics]);

    const handleClinicChange = (selectedOptions) => {
        setData({
            ...data,
            clinics: selectedOptions.map((option) => option.value),
        });
    };

    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const dataOnChangeImages = (e) => {
        setImage(URL.createObjectURL(e.target.files[0]));
        setData({
            ...data,
            [e.target.name]: e.target.files[0],
        });
    };

    const birthdateOnChange = (date) => {
        setData({
            ...data,
            birthdate: date,
        });
    };

    useEffect(() => {
        calculateAge();
    }, [data.birthdate]);

    const calculateAge = () => {
        const age = moment().diff(data.birthdate, 'years');
        setData({
            ...data,
            age: age === 0 ? '0' : age,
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

    return (
        <form
            id={formId}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
            }}
        >
            <div className="row">
                <div className="col-md-12 text-center d-flex">
                    <div className="mx-auto mb-3">
                        <label htmlFor="photo">
                            <img
                                src={image}
                                className="rounded-circle pointer bg-white"
                                style={{
                                    width: '150px',
                                    height: '150px',
                                    objectFit: 'cover',
                                }}
                            />
                        </label>
                    </div>
                    <input
                        type="file"
                        className="custom-file-input"
                        style={{ height: '0px', width: '0px' }}
                        id="photo"
                        name="photo"
                        onChange={dataOnChangeImages}
                    />
                </div>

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
                            value={data.id_number}
                            onChange={RutFormat}
                            onBlur={RutValidate}
                            onFocus={setCleanInputError}
                            placeholder="RUT del cirujano"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12 mb-3">
                        <label htmlFor="clinics" className="form-label">
                            Seleccionar Clínicas
                        </label>
                        <Select
                            isMulti
                            name="clinics"
                            id="clinics"
                            options={
                                loadingClinics
                                    ? []
                                    : clinics.map((clinic) => ({
                                        value: clinic.id,
                                        label: clinic.name,
                                    }))
                            }
                            onChange={handleClinicChange}
                            placeholder={
                                loadingClinics
                                    ? 'Cargando clínicas...'
                                    : 'Elige clínicas'
                            }
                            isLoading={loadingClinics}
                        />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-4">
                    <div className="mb-3">
                        <label htmlFor="first_name" className="form-label">
                            Nombres
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            onChange={dataOnChange}
                            placeholder="Nombres del cirujano"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="mb-3">
                        <label htmlFor="last_name" className="form-label">
                            Apellido Paterno
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="last_name"
                            name="last_name"
                            value={data.last_name}
                            onChange={dataOnChange}
                            placeholder="Apellido paterno del cirujano"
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
                            value={data.second_last_name}
                            onChange={dataOnChange}
                            placeholder="Apellido materno del cirujano"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-4">
                    <div className="mb-3">
                        <label htmlFor="birthdate" className="form-label">
                            F. de Nacimiento{' '}
                            {data.age ? `(${data.age} años)` : ''}
                        </label>
                        <DatePicker
                            maxDate={newDate}
                            dateFormat="dd/MM/yyyy"
                            locale="es"
                            name="birthdate"
                            id="birthdate"
                            selected={
                                data.birthdate
                                    ? new Date(
                                          String(data.birthdate).length > 11
                                              ? data.birthdate
                                              : data.birthdate + 'T00:00:00'
                                      )
                                    : ''
                            }
                            onChange={birthdateOnChange}
                            className="form-control"
                            onFocus={setCleanInputError}
                            showYearDropdown
                            yearDropdownItemNumber={100}
                            scrollableYearDropdown
                        />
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
                                {data.phone_code}
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                id="phone"
                                name="phone"
                                value={data.phone}
                                onChange={dataOnChange}
                                placeholder="Teléfono del cirujano"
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
                            value={data.email}
                            onChange={dataOnChange}
                            placeholder="Email del cirujano"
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
                            value={data.address}
                            onChange={dataOnChange}
                            placeholder="Dirección del cirujano"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>
            <div className="row">
                {showInputPassword ? (
                    <div className="col-md-4">
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                Contraseña
                            </label>
                            <div className="input-group">
                                <input
                                    type="password"
                                    className="form-control"
                                    id="password"
                                    name="password"
                                    value={data.password}
                                    onChange={dataOnChange}
                                    placeholder="Contraseña del cirujano"
                                />
                                <button
                                    type="button"
                                    id="generate-password"
                                    className="btn btn-outline-secondary"
                                    onClick={() => {
                                        setData({
                                            ...data,
                                            password: Math.random()
                                                .toString(36)
                                                .substring(2),
                                        });
                                    }}
                                >
                                    Generar
                                </button>
                            </div>
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                ) : null}



            </div>
        </form>
    );
};

export default FormSurgeon;
