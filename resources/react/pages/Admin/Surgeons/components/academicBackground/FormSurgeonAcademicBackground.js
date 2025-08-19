import React, { useEffect, useState } from 'react';
import {
    setCleanInputError,
    setInputError,
} from '../../../../../helpers/forms';
import DatePicker from 'react-datepicker';

const FormSurgeonAcademicBackground = ({ data, setData, formId }) => {
    const newDate = new Date();

    const dataOnChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const startDateOnChange = (date) => {
        setData({
            ...data,
            start_date: date,
        });
    };

    const endDateOnChange = (date) => {
        setData({
            ...data,
            end_date: date,
        });
    };
    const dataOnChangeFile = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.files[0],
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
                <div className="col-md-12 text-center d-flex">
                    <input
                        type="file"
                        className="custom-file-input"
                        id="attached"
                        name="attached"
                        onChange={dataOnChangeFile}
                    />
                    <div className="invalid-feedback" />
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">
                            Titulo
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="title"
                            name="title"
                            value={data.title}
                            onChange={dataOnChange}
                            onFocus={setCleanInputError}
                            placeholder="Nombres del cirujano"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="institution" className="form-label">
                            Institución
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="institution"
                            name="institution"
                            value={data.institution}
                            onChange={dataOnChange}
                            onFocus={setCleanInputError}
                            placeholder="Nombres del cirujano"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="start_date" className="form-label">
                            Fecha de inicio
                        </label>
                        <DatePicker
                            maxDate={newDate}
                            dateFormat="MM/yyyy"
                            locale="es"
                            name="start_date"
                            id="start_date"
                            selected={
                                data.start_date
                                    ? new Date(
                                          String(data.start_date).length > 11
                                              ? data.start_date
                                              : data.start_date + 'T00:00:00'
                                      )
                                    : ''
                            }
                            onChange={startDateOnChange}
                            className="form-control"
                            onFocus={setCleanInputError}
                            showYearDropdown
                            yearDropdownItemNumber={100}
                            scrollableYearDropdown
                            showMonthYearPicker
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="end_date" className="form-label">
                            Fecha de termino
                        </label>
                        <DatePicker
                            maxDate={newDate}
                            dateFormat="MM/yyyy"
                            locale="es"
                            name="end_date"
                            id="end_date"
                            selected={
                                data.end_date
                                    ? new Date(
                                          String(data.end_date).length > 11
                                              ? data.end_date
                                              : data.end_date + 'T00:00:00'
                                      )
                                    : ''
                            }
                            onChange={endDateOnChange}
                            className="form-control"
                            onFocus={setCleanInputError}
                            showYearDropdown
                            yearDropdownItemNumber={100}
                            scrollableYearDropdown
                            showMonthYearPicker
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormSurgeonAcademicBackground;
