import React from 'react';
import PavilionProvider from '../../../context/Admin/PavilionContext';
import ListPavilion from './List';
import PavilionView from './PavilionView';

const PavilionTable = () => {
    return (
        <PavilionProvider>
            <PavilionView />
        </PavilionProvider>
    );
};

export default PavilionTable;
