import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import { setCleanInputError } from '../../../../helpers/forms';
import moment from 'moment';

const FormHolidayCalendar = ({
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
                            placeholder="Nombre del dia bloqueado"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="date" className="form-label">
                            Fecha
                        </label>
                        <DatePicker
                            autoComplete="off"
                            dateFormat="dd/MM/yyyy"
                            locale="es"
                            name="date"
                            id="date"
                            selected={
                                data.date
                                    ? new Date(
                                          String(data.date).length > 11
                                              ? data.date
                                              : data.date + 'T00:00:00'
                                      )
                                    : ''
                            }
                            popperPlacement="right"
                            placeholderText="Fecha de nacimiento"
                            onChange={dateOnChange}
                            className="form-control"
                            onFocus={setCleanInputError}
                            showYearDropdown
                            yearDropdownItemNumber={100}
                            scrollableYearDropdown
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormHolidayCalendar;
