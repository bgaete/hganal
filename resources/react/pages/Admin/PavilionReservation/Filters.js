import React, { useEffect, useState } from 'react';

const Moment = require('moment');
const MomentRange = require('moment-range');

const moment = MomentRange.extendMoment(Moment);

const Filters = ({ pavilionReservationsResponse, setPavilionReservations }) => {
    const [filter, setFilter] = useState({
        start_date: moment().subtract(1, 'months').format('YYYY-MM-DD'),
        end_date: moment().add(1, 'months').format('YYYY-MM-DD'),
        pavilion: '0',
    });

    useEffect(() => {
        if (
            pavilionReservationsResponse &&
            pavilionReservationsResponse.length &&
            filter
        ) {
            filterData(pavilionReservationsResponse);
        }
    }, [pavilionReservationsResponse, filter]);

    const filterData = (pavilionReservations) => {
        let filtered = pavilionReservations;
        filtered = filtered.filter((p) =>
            betweenDates(
                moment(p.start_date).format('YYYY-MM-DD'),
                moment(filter.start_date).format('YYYY-MM-DD'),
                moment(filter.end_date).format('YYYY-MM-DD')
            )
        );

        if (String(filter.pavilion) !== '0') {
            console.log(filtered);
            filtered = filtered.filter(
                (p) => String(p.pavilion_id) === String(filter.pavilion)
            );
        }
        setPavilionReservations(filtered);
    };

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
            <div className="col-md-3">
                <div className="mb-3">
                    <label htmlFor="start_date">Desde</label>
                    <input
                        type="date"
                        id="start_date"
                        name="start_date"
                        className="form-control"
                        value={filter.start_date}
                        onChange={(e) => handlerFilter(e)}
                    />
                </div>
            </div>
            <div className="col-md-3">
                <div className="mb-3">
                    <label htmlFor="end_date">Hasta</label>
                    <input
                        type="date"
                        id="end_date"
                        name="end_date"
                        className="form-control"
                        value={filter.end_date}
                        onChange={(e) => handlerFilter(e)}
                    />
                </div>
            </div>
            <div className="col-md-3">
                <div className="mb-3">
                    <label htmlFor="pavilion">Pavilion</label>
                    <select
                        id="pavilion"
                        name="pavilion"
                        className="form-control"
                        value={filter.pavilion}
                        onChange={(e) => handlerFilter(e)}
                    >
                        <option value="0">TODOS</option>
                        <option value="1">PAB-01</option>
                        <option value="2">PAB-02</option>
                        <option value="3">PAB-03</option>
                        <option value="4">PAB-04</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filters;
