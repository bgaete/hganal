import React from 'react';
import List from './List';
import ModalCreateProcedure from './components/ModalCreateProcedure';
import ModalEditProcedure from './components/ModalEditProcedure';
import ProcedureProvider from '../../../context/Admin/ProcedureContext';

const Procedures = () => {
    return (
        <ProcedureProvider>
            <List />
            <ModalCreateProcedure />
            <ModalEditProcedure />
        </ProcedureProvider>
    );
};

export default Procedures;
