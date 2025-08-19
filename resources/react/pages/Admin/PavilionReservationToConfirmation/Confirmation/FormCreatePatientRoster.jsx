import React, { useContext, useEffect, useState } from 'react';

const FormCreatePatientRoster = ({data, setData}) => {
    const onChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="row">
            <h4 className='card-title text-uppercase'>
                PLANILLA PACIENTES
            </h4>
            <div className="col-md-4 mb-3">
                <label htmlFor="arsenalero" className="form-label">
                    Arsenalero
                </label>
                <input
                    type="text"
                    value={data.arsenalero}
                    className="form-control"
                    onChange={onChange}
                    name="arsenalero"
                    id="arsenalero"
                />
                <div className="invalid-feedback" />
            </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="nurse" className="form-label">
                    Enfermera
                </label>
                <input
                    type="text"
                    value={data.nurse}
                    className="form-control"
                    onChange={onChange}
                    name="nurse"
                    id="nurse"
                />
                <div className="invalid-feedback" />
            </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="tens_pavilion" className="form-label">
                    Tens Pabellón
                </label>
                <input
                    type="text"
                    value={data.tens_pavilion}
                    className="form-control"
                    onChange={onChange}
                    name="tens_pavilion"
                    id="tens_pavilion"
                />
                <div className="invalid-feedback" />
            </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="tens_anesthetist" className="form-label">
                    Tens Anestesista
                </label>
                <input
                    type="text"
                    value={data.tens_anesthetist}
                    className="form-control"
                    onChange={onChange}
                    name="tens_anesthetist"
                    id="tens_anesthetist"
                />
                <div className="invalid-feedback" />
            </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="pavilion_entry_date" className="form-label">
                    Hora Ingreso Pabellón
                </label>
                <input
                    type="datetime-local"
                    value={data.pavilion_entry_date}
                    className="form-control"
                    onChange={onChange}
                    name="pavilion_entry_date"
                    id="pavilion_entry_date"
                />
                <div className="invalid-feedback" />
            </div>

            <div className="col-md-4 mb-3">
                <label htmlFor="anesthesia_start_date" className="form-label">
                    Hora Inicio Anestesia
                </label>
                <input
                    type="datetime-local"
                    value={data.anesthesia_start_date}
                    className="form-control"
                    onChange={onChange}
                    name="anesthesia_start_date"
                    id="anesthesia_start_date"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="surgery_start_date" className="form-label">
                    Hora Inicio Cirugía
                </label>
                <input
                    type="datetime-local"
                    value={data.surgery_start_date}
                    className="form-control"
                    onChange={onChange}
                    name="surgery_start_date"
                    id="surgery_start_date"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="surgery_end_date" className="form-label">
                    Hora Término Cirugía
                </label>
                <input
                    type="datetime-local"
                    value={data.surgery_end_date}
                    className="form-control"
                    onChange={onChange}
                    name="surgery_end_date"
                    id="surgery_end_date"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="duration_surgery" className="form-label">
                    Tiempo de Duración
                </label>
                <input
                    type="number"
                    value={data.duration_surgery}
                    className="form-control"
                    onChange={onChange}
                    name="duration_surgery"
                    id="duration_surgery"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="is_biopsy" className="form-label">
                    Biopsia
                </label>
                <select
                    className="form-select"
                    value={data.is_biopsy}
                    onChange={onChange}
                    name="is_biopsy"
                    id="is_biopsy"
                >
                    <option value={0}>No</option>
                    <option value={1}>Si</option>
                </select>
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="recovery_entry_date" className="form-label">
                    Hora Ingreso Recuperación
                </label>
                <input
                    type="datetime-local"
                    value={data.recovery_entry_date}
                    className="form-control"
                    onChange={onChange}
                    name="recovery_entry_date"
                    id="recovery_entry_date"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="recovery_departure_date" className="form-label">
                    Hora Ingreso Hospitalización
                </label>
                <input
                    type="datetime-local"
                    value={data.recovery_departure_date}
                    className="form-control"
                    onChange={onChange}
                    name="recovery_departure_date"
                    id="recovery_departure_date"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="transfer" className="form-label">
                    Traslado
                </label>
                <input
                    type="text"
                    value={data.transfer}
                    className="form-control"
                    onChange={onChange}
                    name="transfer"
                    id="transfer"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="complications" className="form-label">
                    Complicaciones
                </label>
                <input
                    type="text"
                    className="form-control"
                    value={data.complications}
                    onChange={onChange}
                    name="complications"
                    id="complications"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="anesthesia_type" className="form-label">
                    Tipo de Anestesia
                </label>
                <input
                    type="text"
                    className="form-control"
                    value={data.anesthesia_type}
                    onChange={onChange}
                    name="anesthesia_type"
                    id="anesthesia_type"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="surgery_type" className="form-label">
                    Tipo de Cirugía
                </label>
                <input
                    type="text"
                    className="form-control"
                    value={data.surgery_type}
                    onChange={onChange}
                    name="surgery_type"
                    id="surgery_type"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="record_responsible" className="form-label">
                    Responsable Registro
                </label>
                <input
                    type="text"
                    className="form-control"
                    value={data.record_responsible}
                    onChange={onChange}
                    name="record_responsible"
                    id="record_responsible"
                />
                <div className="invalid-feedback" />
                </div>
            <div className="col-md-4 mb-3">
                <label htmlFor="days_hospitalized" className="form-label">
                    Cant. Días Hospitalización
                </label>
                <input
                    type="number"
                    value={data.days_hospitalized}
                    className="form-control"
                    onChange={onChange}
                    name="days_hospitalized"
                    id="days_hospitalized"
                />
                <div className="invalid-feedback" />
                </div>
        </div>
    );
};


export default FormCreatePatientRoster;