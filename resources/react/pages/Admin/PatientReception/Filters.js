import React, { useEffect, useState } from 'react';

const Moment = require('moment');
const MomentRange = require('moment-range');

const moment = MomentRange.extendMoment(Moment);

const Filters = ({ getPavilionReservationPatientReceptions }) => {
    const [filter, setFilter] = useState({
        start_date: moment().subtract(1, 'months').format('YYYY-MM-DD'),
        end_date: moment().add(1, 'months').format('YYYY-MM-DD'),
        type: 'ACCEPTED',
    });

    useEffect(() => {
        getPavilionReservationPatientReceptions(filter.type);
    }, [filter]);

    const betweenDates = (dateVerified, start, end) => {
        let startDate = new Date(start);
        let endDate = new Date(end);
        let date = new Date(dateVerified);
        let range = Moment().range(startDate, endDate);
        return range.contains(date);
    };

    const handlerFilter = (e) => {
        setFilter({
            ...filter,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="row">
            {/*<div className="col-md-3">*/}
            {/*    <div className="mb-3">*/}
            {/*        <label htmlFor="start_date">Desde</label>*/}
            {/*        <input*/}
            {/*            type="date"*/}
            {/*            id="start_date"*/}
            {/*            name="start_date"*/}
            {/*            className="form-control"*/}
            {/*            value={filter.start_date}*/}
            {/*            onChange={(e) => handlerFilter(e)}*/}
            {/*        />*/}
            {/*    </div>*/}
            {/*</div>*/}
            {/*<div className="col-md-3">*/}
            {/*    <div className="mb-3">*/}
            {/*        <label htmlFor="end_date">Hasta</label>*/}
            {/*        <input*/}
            {/*            type="date"*/}
            {/*            id="end_date"*/}
            {/*            name="end_date"*/}
            {/*            className="form-control"*/}
            {/*            value={filter.end_date}*/}
            {/*            onChange={(e) => handlerFilter(e)}*/}
            {/*        />*/}
            {/*    </div>*/}
            {/*</div>*/}
            <div className="col-md-3">
                <div className="mb-3">
                    <label htmlFor="type">Tipo</label>
                    <select
                        id="type"
                        name="type"
                        className="form-control"
                        value={filter.type}
                        onChange={(e) => handlerFilter(e)}
                    >
                        <option value="ACCEPTED">ACEPTADAS</option>
                        <option value="PATIENT_RECEIVED">
                            PACIENTES RECEPCIONADOS
                        </option>
                        <option value="SURGERY_PERFORMED">
                            CIRUGÍAS REALIZADAS
                        </option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filters;
