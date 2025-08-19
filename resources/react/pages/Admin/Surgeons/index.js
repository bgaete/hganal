import React from 'react';
import List from './List';
import ModalCreateSurgeon from './components/personalInformation/ModalCreateSurgeon';
import ModalEditSurgeon from './components/personalInformation/ModalEditSurgeon';
import SurgeonProvider from '../../../context/Admin/SurgeonContext';

const Surgeons = () => {
    return (
        <SurgeonProvider>
            <List />
            <ModalCreateSurgeon />
            <ModalEditSurgeon />
        </SurgeonProvider>
    );
};

export default Surgeons;
