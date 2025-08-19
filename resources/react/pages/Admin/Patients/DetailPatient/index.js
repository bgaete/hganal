import React from 'react';
import PatientProvider from '../../../../context/Admin/PatientContext';
import Detail from './Detail';

const DetailPatient = () => {
    return (
        <PatientProvider>
            <Detail />
        </PatientProvider>
    );
};

export default DetailPatient;
