import React, { useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import PavilionReservationRequestProvider from '../../../context/Admin/PavilionReservationRequest';
import StepHandle from './steps/StepHandle';

const PavilionReservation = () => {
    return (
        <PavilionReservationRequestProvider>
            <DefaultContainer
                title="Solicitud de Pabellón"
                breadcrumbItem="Solicitud de Pabellón"
            >
                <StepHandle />
            </DefaultContainer>
        </PavilionReservationRequestProvider>
    );
};

export default PavilionReservation;
