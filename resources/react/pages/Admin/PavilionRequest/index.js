import React, { useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import PavilionRequestProvider from '../../../context/Admin/PavilionRequestContext';
import StepHandle from './steps/StepHandle';

const PavilionRequest = () => {
    return (
        <PavilionRequestProvider>
            <DefaultContainer
                title="Solicitudes de Reserva"
                breadcrumbItem="Solicitudes de Reserva"
            >
                <StepHandle />
            </DefaultContainer>
        </PavilionRequestProvider>
    );
};

export default PavilionRequest;
