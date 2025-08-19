import React, { useState } from 'react';
import { ServiceAdmin, ServicePavilionReservation } from '../services/Service';
const usePavilionReservation = () => {
    const [loadingPavilionReservationId, setLoadingPavilionReservationId] =
        useState(false);
    const [pavilionReservation, setPavilionReservation] = useState(null);
    const [schedulePavilion, setSchedulePavilion] = useState([]);
    const [loadingSchedulePavilion, setLoadingSchedulePavilion] =
        useState(false);

    const getSchedulePavilion = async (date, pavilion_id) => {
        setLoadingSchedulePavilion(true);
        fetch(ServicePavilionReservation.SCHEDULE_PAVILION_RESERVATION.INDEX, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: 0,
                date: date,
                pavilion_id: pavilion_id,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingSchedulePavilion(false);
                if (data.status === 'success') {
                    setSchedulePavilion([
                        ...data.data.schedulePavilion.pavilion_locked_slots,
                        ...data.data.schedulePavilion.pavilion_ranges,
                    ]);
                }
            });
    };

    const getPavilionReservationId = (pavilionReservationId) => {
        console.log('pavilionReservationId', pavilionReservationId);
        setLoadingPavilionReservationId(true);
        fetch(
            ServiceAdmin.PAVILION_RESERVATION.GET_PAVILION_RESERVATION.replace(
                ':id',
                pavilionReservationId
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPavilionReservation(data.data.pavilionReservation);
                    setLoadingPavilionReservationId(true);
                }
            });

        setLoadingPavilionReservationId(false);
    };

    const getSchedulePavilionData = async (date, pavilion_id) => fetch(ServicePavilionReservation.SCHEDULE_PAVILION_RESERVATION.INDEX, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            id: 0,
            date: date,
            pavilion_id: pavilion_id,
        }),
    })

    return {
        pavilionReservation,
        setPavilionReservation,
        loadingPavilionReservationId,
        setLoadingPavilionReservationId,
        loadingSchedulePavilion,
        getPavilionReservationId,
        getSchedulePavilion,
        schedulePavilion,

        getSchedulePavilionData,
    };
};

export default usePavilionReservation;
