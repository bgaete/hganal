import React, { useEffect, useState } from 'react';
import {
    setCleanInputError,
    setInputError,
} from '../../../../../helpers/forms';
import { v4 as uuid } from 'uuid';
import RutValidator from 'w2-rut-validator';
import toastr from 'toastr';

const FormSurgeonTeam = ({ data, setData, formId }) => {
    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const teams = [
        {
            value: 'Arsenalero',
            name: 'Arsenalero',
        },
        {
            value: 'Anestesista',
            name: 'Anestesista',
        },
        {
            value: 'Ayudante',
            name: 'Ayudante',
        },
        {
            value: 'Cirujano',
            name: 'Cirujano',
        },
    ];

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
            <div className="row mt-4">
                <div className="col-md-6">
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

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="first_name" className="form-label">
                            Nombre
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            onChange={dataOnChange}
                            onFocus={setCleanInputError}
                            placeholder="Nombre"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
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
                            onFocus={setCleanInputError}
                            placeholder="Apellido paterno"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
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
                            onFocus={setCleanInputError}
                            placeholder="Apellido materno"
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
                            onFocus={setCleanInputError}
                            placeholder="Dirección"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="">Rol</label>
                        <select
                            className="form-control form-select"
                            name="role"
                            onChange={dataOnChange}
                            value={data.role}
                            onFocus={setCleanInputError}
                        >
                            <option value="">Seleccionar un cliente</option>
                            {teams.map((team) => (
                                <option key={uuid()} value={team.value}>
                                    {team.name}
                                </option>
                            ))}
                        </select>
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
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
            </div>
        </form>
    );
};

export default FormSurgeonTeam;
