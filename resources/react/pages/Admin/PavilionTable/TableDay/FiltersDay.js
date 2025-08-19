import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import moment from 'moment';
import { registerLocale } from 'react-datepicker';
import es from 'date-fns/locale/es';

const Filters = ({ filter, handlerFilter }) => {
    return (
        <div className="row">
            <div className="col-md-3">
                <div className="mb-3">
                    <label htmlFor="date">Fecha</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        className="form-control"
                        value={filter.date}
                        onChange={(e) => handlerFilter(e)}
                    />
                </div>
            </div>
        </div>
    );
};

export default Filters;
