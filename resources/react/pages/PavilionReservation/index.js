import React, { useEffect, useState } from 'react';
import DefaultContainer from '../../components/default/DefaultContainer';
import PavilionReservationProvider from '../../context/PavilionReservation';
import StepHandle from './steps/StepHandle';
import ModalSelectionSurgeon from '../components/ModalSelectionSurgeon';

const PavilionReservation = () => {
    return (
        <PavilionReservationProvider>
            <DefaultContainer
                title="Solicitud de Pabellón"
                breadcrumbItem="Solicitud de Pabellón"
            >
                <StepHandle />
            </DefaultContainer>
        </PavilionReservationProvider>
    );
};

export default PavilionReservation;
