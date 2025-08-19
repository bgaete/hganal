import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { ServiceSettingPavilionRequestAllowedMonths } from '../services/Service';

const useMonthsAllowed = () => {

    const [monthsAllowed, setMonthsAllowed] = useState([]);

    useEffect(() => {
        getMonthsAllowed();
    }, []);

    const getMonthsAllowed = () => {
        fetch(ServiceSettingPavilionRequestAllowedMonths.INDEX)
            .then((response) => response.json())
            .then((data) => {
                setMonthsAllowed(data.data.months.map((item) => item.month));
            });
    };

    const getMaxDateAllowed = () => {
        if (monthsAllowed.length === 0) return moment().format('YYYY-MM-DD');
        const dates = monthsAllowed.map((item) => {
            const date = moment(item, 'MM-YYYY').endOf('month').format('YYYY-MM-DD');
            return moment(date, 'YYYY-MM-DD');
        });

        const lastDay = moment.max(dates).format('YYYY-MM-DD');
        return lastDay
    };

    return {
        monthsAllowed,
        getMaxDateAllowed
    };
};

export default useMonthsAllowed;