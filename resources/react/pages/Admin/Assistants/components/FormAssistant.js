import React, { useEffect, useState } from 'react';
import { setCleanInputError, setInputError } from '../../../../helpers/forms';
import RutValidator from 'w2-rut-validator';
import toastr from 'toastr';
import Select from "react-select";
import useAssistants from "../../../../hooks/useAssistants";

const FormAssistant = ({
    data,
    setData,
    formId,
    showInputPassword = false,
}) => {

    const {
        getPermissionAssistant,
        optionPermissions
    } = useAssistants();

    useEffect(() => {
        getPermissionAssistant();
    }, []);


    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const dataOnChangeSelect = (e) => {
        setData({
            ...data,
            ['select_permissions']: e,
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
                <div className="col" >
                    <div>
                        <label className="form-label">
                            Permisos del asistente
                        </label>
                        <Select
                            value={data.select_permissions}
                            options={optionPermissions?.map((item) => ({
                                value: item.id,
                                label: item.public_name,
                            }))}
                            onChange={dataOnChangeSelect}
                            isMulti
                            className="basic-multi-select"
                            classNamePrefix="select"
                        />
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
                            onChange={dataOnChange}
                            placeholder="Nombres del asistente"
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
