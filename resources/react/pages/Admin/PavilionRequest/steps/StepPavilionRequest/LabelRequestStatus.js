import React from 'react';

const LabelRequestStatus = ({ status }) => {
    switch (status) {
        case 'CREATED':
            return (
                <label className="d-block font-size-12 badge bg-info">
                    NUEVA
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
        case 'PATIENT_RECEIVED':
            return (
                <label className="d-block font-size-12 badge bg-info">
                    PACIENTE RECEPCIONADO
                </label>
            );
        case 'SURGERY_PERFORMED':
            return (
                <label className="d-block font-size-12 badge bg-success">
                    CIRUGÍA REALIZADA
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

export default LabelRequestStatus;
