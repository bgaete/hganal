import React, { useEffect, useState } from 'react';
import DefaultContainer from '../../components/default/DefaultContainer';
import PavilionReservationProvider from '../../context/PavilionReservation';
import StepHandle from './steps/StepHandle';
import ModalSelectionSurgeon from '../components/ModalSelectionSurgeon';

const QuickScheduling = () => {
    return (
        <PavilionReservationProvider>
            <DefaultContainer
                title="Agendamiento Rápido"
                breadcrumbItem="Agendamiento Rápido"
            >
                <StepHandle />
            </DefaultContainer>
        </PavilionReservationProvider>
    );
};

export default QuickScheduling;
