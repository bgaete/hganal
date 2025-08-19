import React from 'react';

const LabelRequestStatus = ({ status }) => {
    switch (status) {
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
        default:
            return (
                <label className="d-block font-size-12 badge bg-danger">
                    ERROR
                </label>
            );
    }
};

export default LabelRequestStatus;
