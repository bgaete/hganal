import React, { useEffect, useState } from 'react';
import Select from 'react-select';

const FormSupply = ({ data, setData, formId }) => {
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
                        <label htmlFor="code" className="form-label">
                            Código
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="code"
                            name="code"
                            value={data.code}
                            onChange={dataOnChange}
                            placeholder="Código del insumo"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                            Descripción
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="description"
                            name="description"
                            value={data.description}
                            onChange={dataOnChange}
                            placeholder="Descripción"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label
                            htmlFor="price_anesthetist"
                            className="form-label"
                        >
                            Precio
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="price"
                            name="price"
                            value={data.price}
                            onChange={dataOnChange}
                            placeholder="Precio de insumo"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label
                            htmlFor="recommended_minimum_clinical_samples"
                            className="form-label"
                        >
                            Stock
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="stock"
                            name="stock"
                            value={data.stock}
                            onChange={dataOnChange}
                            placeholder="Stock del insumo"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormSupply;
