import React, { useEffect, useState } from 'react';
import { setCleanInputError, setInputError } from '../../../../helpers/forms';
import RutValidator from 'w2-rut-validator';
import toastr from 'toastr';

const FormAdmin = ({
    data,
    setData,
    formId,
    roles,
    showInputPassword = false,
}) => {
    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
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
                <div className="col-md-4">
                    <div className="mb-3">
                        <label htmlFor="role" className="form-label">
                            Rol
                        </label>
                        <select
                            className="form-control form-select"
                            id="role"
                            name="role"
                            value={data.role}
                            onChange={dataOnChange}
                            placeholder=""
                        >
                            {roles.map((item) => {
                                return (
                                    <option key={item.name} value={item.name}>
                                        {item.name}
                                    </option>
                                );
                            })}
                        </select>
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

export default FormAdmin;
