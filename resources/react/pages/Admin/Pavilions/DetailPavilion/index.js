import React from 'react';
import PavilionProvider from '../../../../context/Admin/PavilionContext';
import Detail from './Detail';
import ModalCreatePavilion from '../components/ModalCreatePavilion';
import ModalEditPavilion from '../components/ModalEditPavilion';

const Pavilion = () => {
    return (
        <PavilionProvider>
            <Detail />
            <ModalEditPavilion />
        </PavilionProvider>
    );
};

export default Pavilion;
