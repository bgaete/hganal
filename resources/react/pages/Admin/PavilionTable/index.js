import React from 'react';
import PavilionProvider from '../../../context/Admin/PavilionContext';
import PavilionView from './PavilionView';

const PavilionTable = ({ removeTopMargin = false }) => {
    return (
        <PavilionProvider>
            <PavilionView removeTopMargin={removeTopMargin} />
        </PavilionProvider>
    );
};

export default PavilionTable;