import React, { useContext, useEffect, useState } from 'react';
import { STEP_PATIENT } from '../../../../../context/PavilionBudget/data';
import toastr from 'toastr';
import LazyLoadingWithCard from '../../../../../components/LazyLoadingWithCard';
import useFetch from '../../../../../hooks/helpers/useFetch';
import { PavilionBudgetContext } from '../../../../../context/PavilionBudget';
import RutValidator from 'w2-rut-validator';
import {
    formValidator,
    setCleanInputError,
    setInputError,
} from '../../../../../helpers/forms';
import { ServicePavilionBudget } from '../../../../../services/Service';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from 'react-datepicker';
import es from 'date-fns/locale/es';

registerLocale('es', es);

const StepSurgeon = () => {
    const newDate = new Date();

    const { doFetch, response, loading, exception } = useFetch();
    const [validation, setValidation] = useState(true);

    const {
        setStep,
        selectedSurgeon,
        setSelectedSurgeon,
        selectedOtherInfo,
        setSelectedOtherInfo,
    } = useContext(PavilionBudgetContext);

    const defaultSurgeon = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        address: '',
        phone_code: '+56',
        phone: '',
        is_staff_anesthetist: 0,
    };

    const [surgeon, setSurgeon] = useState(defaultSurgeon);

    useEffect(() => {
        if (selectedSurgeon) {
            setSurgeon(selectedSurgeon);
        }
    }, []);

    useEffect(() => {
        setSelectedSurgeon(surgeon);
        setSelectedOtherInfo({
            ...selectedOtherInfo,
            ['require_anesthetist_staff']: surgeon.is_staff_anesthetist,
        });
    }, [surgeon]);

    const findByIdNumber = () => {
        doFetch(
            {
                url: `${ServicePavilionBudget.FIND_SURGEON_BY_ID_NUMBER}/?id_number=${surgeon.id_number}`,
                method: 'get',
            },
            {
                onSuccess: (response) => {
                    const { surgeon } = response.data;
                    setSurgeon(surgeon);
                    setValidation(false);
                },
            }
        );
    };

    const surgeonOnChange = (e) => {
        setSurgeon({
            ...surgeon,
            [e.target.name]: e.target.value,
        });
    };

    const birthdateOnChange = (date) => {
        setSurgeon({
            ...surgeon,
            birthdate: date,
            age: moment().diff(date, 'years'),
        });
    };

    const calculateAge = (e) => {
        const age = e.target.value
            ? moment().diff(surgeon.birthdate, 'years')
            : '';
        setSurgeon({
            ...surgeon,
            age: age === 0 ? '0' : age,
        });
    };

    const emailValidate = (email) => {
        fetch(ServicePavilionBudget.VALIDATION_EMAIL.replace(':email', email), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success' && data.data) {
                    setInputError(
                        'email',
                        'El email ya se encuentra registrado.'
                    );
                }
            });
    };

    const RutFormat = (e) => {
        if (RutValidator.isValid(e.target.value)) {
            setSurgeon({
                ...surgeon,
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
            setSurgeon({
                ...surgeon,
                id_number: '',
            });
        } else {
            findByIdNumber();
        }
    };

    const nextStep = () => {
        if (selectedSurgeon) {
            let dataFormValidator = [];
            Object.entries(selectedSurgeon).forEach((itemSurgeon, key) => {
                dataFormValidator.push({
                    value: itemSurgeon[1],
                    key: itemSurgeon[0],
                    rules: [],
                });

                if (!defaultSurgeon.hasOwnProperty(itemSurgeon[0])) {
                    return;
                }

                console.log(itemSurgeon[1]);

                if (itemSurgeon[0] != 'is_staff_anesthetist') {
                    dataFormValidator[key].rules.push({
                        required: 'El dato es requerido',
                    });
                }

                if (itemSurgeon[0] === 'phone') {
                    dataFormValidator[key].rules.push({
                        number: 'El teléfono debe ser numérico',
                    });
                }
            });

            let validator = formValidator(dataFormValidator);
            if (!validator.isValid) {
                validator.errors.forEach((error) => {
                    setInputError(error.key, error.message);
                });
                emailValidate(surgeon.email);
                return;
            }

            setStep(STEP_PATIENT);
        } else {
            toastr.info(`Por favor ingrese los datos del cirujano.`);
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
                                value={surgeon.id_number}
                                onChange={RutFormat}
                                onBlur={RutValidate}
                                onFocus={setCleanInputError}
                                placeholder="RUT del cirujano"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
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
                                value={
                                    surgeon.first_name.trim().split(/\s+/).length === 1
                                      ? [surgeon.first_name, surgeon.last_name, surgeon.second_last_name]
                                          .filter(Boolean)
                                          .join(' ')
                                      : surgeon.first_name
                                }
                                onChange={surgeonOnChange}
                                placeholder="Nombres del cirujano"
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
                                {surgeon.age ? `(${surgeon.age} años)` : ''}
                            </label>
                            <DatePicker
                                autoComplete="off"
                                maxDate={newDate}
                                dateFormat="dd/MM/yyyy"
                                locale="es"
                                name="birthdate"
                                id="birthdate"
                                selected={
                                    surgeon.birthdate
                                        ? new Date(
                                              String(surgeon.birthdate).length >
                                              11
                                                  ? surgeon.birthdate
                                                  : surgeon.birthdate +
                                                    'T00:00:00'
                                          )
                                        : ''
                                }
                                popperPlacement="right"
                                placeholderText="Fecha de nacimiento del cirujano"
                                onChange={birthdateOnChange}
                                className="form-control"
                                onFocus={setCleanInputError}
                                onBlur={calculateAge}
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
                                    {surgeon.phone_code}
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="phone"
                                    name="phone"
                                    value={surgeon.phone}
                                    onChange={surgeonOnChange}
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
                                value={surgeon.email}
                                onChange={surgeonOnChange}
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
                                value={surgeon.address}
                                onChange={surgeonOnChange}
                                placeholder="Dirección del cirujano"
                            />
                            <div className="invalid-feedback" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-12 text-right mt-4">
                <button className="btn btn-primary" onClick={nextStep}>
                    Continuar <i className="fa fa-chevron-right" />
                </button>
            </div>
        </div>
    );
};

export default StepSurgeon;
