import React from 'react';
import List from './List';
import ClinicProvider from '../../../context/Admin/ClinicContext';
import ModalCreateClinic from './components/ModalCreateClinic';

const Admins = () => {
    return (
        <ClinicProvider>
            <List />
            <ModalCreateClinic />
        </ClinicProvider>
    );
};

export default Admins;
