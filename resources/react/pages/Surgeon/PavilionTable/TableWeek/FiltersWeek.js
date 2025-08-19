import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import DefaultToolBar from '../../../../components/default/DefaultToolBar';
import moment from 'moment';
import { registerLocale } from 'react-datepicker';
import es from 'date-fns/locale/es';

registerLocale('es', es);

const FiltersWeek = ({ filter, handlerFilter }) => {
    return (
        <DefaultToolBar
            center={
                <div className="row">
                    <div className="col-md-3">
                        <div className="mb-3">
                            <DatePicker
                                selected={filter.startDate}
                                onChange={(e) => handlerFilter(e)}
                                className="form-control"
                                calendarStartDay={1}
                                startDate={filter.startDate}
                                endDate={filter.endDate}
                                selectsRange
                                locale="es"
                            />
                        </div>
                    </div>
                </div>
            }
        />
    );
};

export default FiltersWeek;
