import React from 'react';

const LabelStatusHistoryReservation = ({ status }) => {
    switch (status) {
        case 'CREATED':
            return (
                <label className="d-block font-size-12 badge bg-info">
                    SOLICITADA
                </label>
            );
        case 'ACCEPTED':
            return (
                <label className="d-block font-size-12 badge bg-success">
                    ACEPTADA
                </label>
            );
        case 'REJECTED':
            return (
                <label className="d-block font-size-12 badge bg-danger">
                    RECHAZADA
                </label>
            );
        case 'CANCELLED':
            return (
                <label className="d-block font-size-12 badge bg-danger">
                    CANCELADA
                </label>
            );
        default:
            return (
                <label className="d-block font-size-12 badge bg-danger">
                    ERROR
                </label>
            );
    }
};

export default LabelStatusHistoryReservation;
