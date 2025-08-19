import React, { useEffect, useState } from 'react';

const Moment = require('moment');
const MomentRange = require('moment-range');

const moment = MomentRange.extendMoment(Moment);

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
