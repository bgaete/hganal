import React, { useEffect, useState } from 'react';

const FormClinic = ({ data, setData, formId }) => {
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
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="first_name" className="form-label">
                            Nombre
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            value={data.name}
                            onChange={dataOnChange}
                            placeholder="Ej: Clínica 0"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="abreviation" className="form-label">
                            Abreviación
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="abreviation"
                            name="abreviation"
                            value={data.abreviation}
                            onChange={dataOnChange}
                            placeholder="Ej: CLI-00"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="color" className="form-label">
                            Color
                        </label>
                        <input
                            type="color"
                            className="form-control"
                            id="color"
                            name="color"
                            value={data.color}
                            onChange={dataOnChange}
                            placeholder="#ffffff"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="phone" className="form-label">
                            Teléfono
                        </label>
                        <input
                            type="phone"
                            className="form-control"
                            id="phone"
                            name="phone"
                            value={data.phone}
                            onChange={dataOnChange}
                            placeholder="Numero de teléfono"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="email"
                            name="email"
                            value={data.email}
                            onChange={dataOnChange}
                            placeholder="Email de la clínica"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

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
                            placeholder="Dirección de la clínica"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormClinic;
