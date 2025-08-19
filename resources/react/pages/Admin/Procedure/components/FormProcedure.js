import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import { setCleanInputError } from '../../../../helpers/forms';
import moment from 'moment';
import Select from 'react-select';

const FormProcedure = ({
    data,
    setData,
    formId,
    procedureCombined,
    procedureCategories,
}) => {
    const rangeTimeBlock = [
        '00:30', '01:00', '01:30', '02:00', '02:30', '03:00', 
        '03:30', '04:00', '04:30', '05:00', '05:30', '06:00', 
        '06:30', '07:00', '07:30', '08:00', '08:30', '09:00', 
        '09:30', '10:00'
    ];

    const dataOnChange = (e) => {
        const { name, type, checked, value } = e.target;
    
        setData({
            ...data,
            [name]: type === "checkbox" ? (checked ? 1 : 0) : value, 
        });
    };

    const handleChangeProcedureCombined = (selectedOption) => {
        setData({
            ...data,
            surgeries: selectedOption,
        });
    };

    const handleChangeProcedureCategory = (selectedOption) => {
        setData({
            ...data,
            procedure_category_id: selectedOption,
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
                            value={data.code || ''}
                            onChange={dataOnChange}
                            placeholder="Código del procedimiento"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label
                            htmlFor="procedure_category_id"
                            className="form-label"
                        >
                            Categoría
                        </label>
                        <Select
                            value={data.procedure_category_id}
                            options={procedureCategories}
                            name="procedure_category_id"
                            onChange={handleChangeProcedureCategory}
                            className="select"
                            classNamePrefix="select"
                        />
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                            Nombre
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            value={data.name || ''}
                            onChange={dataOnChange}
                            placeholder="Nombre del procedimiento"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="abbreviation" className="form-label">
                            Abreviación
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="abbreviation"
                            name="abbreviation"
                            value={data.abbreviation || ''}
                            onChange={dataOnChange}
                            placeholder="Abreviación del procedimiento"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="time_block" className="form-label">
                            Tiempo
                        </label>

                        <select
                            className="form-control form-select"
                            id="time_block"
                            name="time_block"
                            value={data.time_block || ''}
                            onChange={dataOnChange}
                        >
                            {rangeTimeBlock.map(time => (
                                <option key={time} value={time}>{time}</option>
                            ))}
                        </select>
                        <div className="invalid-feedback" />
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="mb-3">
                        <label
                            htmlFor="price_hospitalization_ambulatory"
                            className="form-label"
                        >
                            Precio Ambulatoria
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="price_hospitalization_ambulatory"
                            name="price_hospitalization_ambulatory"
                            value={data.price_hospitalization_ambulatory || ''}
                            onChange={dataOnChange}
                            placeholder="Precio ambulatoria"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label
                            htmlFor="price_hospitalization_night_shared"
                            className="form-label"
                        >
                            Precio Hospitalización habitación compartida
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="price_hospitalization_night_shared"
                            name="price_hospitalization_night_shared"
                            value={data.price_hospitalization_night_shared || ''}
                            onChange={dataOnChange}
                            placeholder="Precio habitación compartida"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label
                            htmlFor="price_hospitalization_night_individual"
                            className="form-label"
                        >
                            Precio Hospitalización habitación individual
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="price_hospitalization_night_individual"
                            name="price_hospitalization_night_individual"
                            value={data.price_hospitalization_night_individual || ''}
                            onChange={dataOnChange}
                            placeholder="Precio habitación individual"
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
                            Precio Anestesista
                        </label>
                        <input
                            type="number"
                            className="form-control"
                            id="price_anesthetist"
                            name="price_anesthetist"
                            value={data.price_anesthetist || ''}
                            onChange={dataOnChange}
                            placeholder="Precio anestesista"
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
                            Recomendación Muestra Clínica
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="recommended_minimum_clinical_samples"
                            name="recommended_minimum_clinical_samples"
                            value={data.recommended_minimum_clinical_samples || ''}
                            onChange={dataOnChange}
                            placeholder="Recomendación muestra clínica"
                        />
                        <div className="invalid-feedback" />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="mb-3">
                        <label htmlFor="surgeries" className="form-label">
                            Cirugías - Para cirugías combinadas
                        </label>
                        <Select
                            value={data.surgeries}
                            options={procedureCombined}
                            name="surgeries"
                            onChange={handleChangeProcedureCombined}
                            isMulti
                            className="basic-multi-select"
                            classNamePrefix="select"
                        />
                    </div>
                </div>
               <div className="col-md-6">
                    <div className="mb-3 form-check form-switch">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="is_visible"
                            name="is_visible"
                            checked={data.is_visible === 1 || Boolean(data.is_visible)}
                            onChange={dataOnChange}
                        />
                        <label htmlFor="is_visible" className="form-check-label">
                            ¿Es visible en presupuesto?
                        </label>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default FormProcedure;