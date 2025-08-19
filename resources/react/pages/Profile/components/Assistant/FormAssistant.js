import React, { useEffect, useState } from 'react';
import { setCleanInputError, setInputError } from '../../../../helpers/forms';
import RutValidator from 'w2-rut-validator';
import toastr from 'toastr';

const FormAssistant = ({
    data,
    setData,
    formId,
    showInputPassword = false,
}) => {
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

    return (
        <form
            id={formId}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
            }}
        >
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
                            value={data.id_number}
                            onChange={RutFormat}
                            onBlur={RutValidate}
                            onFocus={setCleanInputError}
                            placeholder="RUT del asistente"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col" />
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
                            placeholder="Nombres del asistente"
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
                            placeholder="Apellido paterno del asistente"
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
                            placeholder="Apellido materno del asistente"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>

            <div className="row">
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
                                placeholder="Teléfono del asistente"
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
                            placeholder="Email del asistente"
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
                                    placeholder="Contraseña del asistente"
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

export default FormAssistant;
