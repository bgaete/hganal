import React from 'react';
import ClinicProvider from '../../../../context/Admin/ClinicContext';
import Detail from './Detail';
import ModalCreateClinic from '../components/ModalCreateClinic';
import ModalEditClinic from '../components/ModalEditClinic';

const DetailClinic = () => {
    return (
        <ClinicProvider>
            <Detail />
            <ModalCreateClinic />
            <ModalEditClinic />
        </ClinicProvider>
    );
};

export default DetailClinic;
