import React, { useContext, useState } from 'react';
import { ServiceAdmin, ServiceSurgeon } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import moment from 'moment';
import { AuthContext } from '../context/AuthContext';

const useDashBoardAdmin = () => {
    const defaultCounterData = {
        countSurgeon: 0,
        countPatient: 0,
        countReservationPaid: 0,
    };
    const defaultReservationPaidMonth = {
        date: [],
        count: [],
    };
    const [loadingCounterData, setLoadingCounterData] = useState(false);
    const [counterData, setCounterData] = useState(defaultCounterData);

    const [loadingReservations, setLoadingReservations] = useState(false);
    const [reservations, setReservations] = useState();

    const [loadingReservationChart, setLoadingReservationChart] =
        useState(false);
    const [reservationChart, setReservationChart] = useState(
        defaultReservationPaidMonth
    );

    const { auth } = useContext(AuthContext);

    const getCounters = async (surgeon_id) => {
        setLoadingCounterData(true);
        fetch(ServiceSurgeon.DASHBOARD.COUNTER, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
            body: JSON.stringify({ surgeon_id: surgeon_id }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setCounterData(data.data);
                    setLoadingCounterData(true);
                }
            });
    };

    const getReservations = async (surgeon_id) => {
        setLoadingReservations(true);
        fetch(ServiceSurgeon.DASHBOARD.RESERVATIONS, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
            body: JSON.stringify({ surgeon_id: surgeon_id }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setReservations(data.data.reservations);
                    setLoadingReservations(true);
                }
            });
    };

    const getReservationChart = async (surgeon_id) => {
        setLoadingReservationChart(true);
        fetch(ServiceSurgeon.DASHBOARD.RESERVATIONS_CHART, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
            body: JSON.stringify({ surgeon_id: surgeon_id }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setReservationChart(data.data.reservationsChart);
                    setLoadingReservationChart(true);
                }
            });
    };

    return {
        getCounters,
        getReservations,
        getReservationChart,
        reservations,
        loadingReservations,
        reservationChart,
        loadingReservationChart,
        loadingCounterData,
        counterData,
    };
};

export default useDashBoardAdmin;
