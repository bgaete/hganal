import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import { setCleanInputError } from '../../../../helpers/forms';
import moment from 'moment';

const FormSetting = ({ data, setData, formId, showInputPassword = false }) => {
    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };
    const dateOnChange = (date) => {
        setData({
            ...data,
            date: date,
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
                <div className="col-md-12">
                    <div className="mb-3">
                        <label htmlFor="first_name" className="form-label">
                            Valor
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="value"
                            name="value"
                            value={data.value}
                            onChange={dataOnChange}
                            placeholder="Valor"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="mb-3">
                        <label htmlFor="date" className="form-label">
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
            </div>
        </form>
    );
};

export default FormSetting;
