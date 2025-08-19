import React from 'react';
import List from './List';
import PavilionProvider from '../../../context/Admin/PavilionContext';
import ModalCreatePavilion from './components/ModalCreatePavilion';

const Admins = () => {
    return (
        <PavilionProvider>
            <List />
            <ModalCreatePavilion />
        </PavilionProvider>
    );
};

export default Admins;
