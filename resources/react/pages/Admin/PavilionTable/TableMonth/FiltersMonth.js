import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { registerLocale } from 'react-datepicker';
import { setCleanInputError } from '../../../../helpers/forms';
import es from 'date-fns/locale/es';

registerLocale('es', es);

const Moment = require('moment');
const MomentRange = require('moment-range');

const moment = MomentRange.extendMoment(Moment);

const FiltersMonth = ({ filter, handlerFilter }) => {
    return (
        <div className="row">
            <div className="col-md-3">
                <div className="mb-3">
                    <label htmlFor="date" className="form-label">
                        Fecha
                    </label>
                    <DatePicker
                        className="form-control"
                        name="date"
                        dateFormat="MM/yyyy"
                        selected={filter.date}
                        onChange={(e) => handlerFilter(e)}
                        showMonthYearPicker
                        locale="es"
                    />
                </div>
            </div>
        </div>
    );
};

export default FiltersMonth;
