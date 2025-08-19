import React from 'react';
import List from './List';
import ModalCreatePatient from './components/ModalCreatePatient';
import ModalEditPatient from './components/ModalEditPatient';
import PatientProvider from '../../../context/Admin/PatientContext';

const Patients = () => {
    return (
        <PatientProvider>
            <List />
            <ModalCreatePatient />
            <ModalEditPatient />
        </PatientProvider>
    );
};

export default Patients;
