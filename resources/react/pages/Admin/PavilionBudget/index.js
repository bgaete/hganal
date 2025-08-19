import React from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import PavilionBudgetProvider from '../../../context/PavilionBudget';
import StepHandle from './steps/StepHandle';

const PavilionBudget = () => {
    return (
        <PavilionBudgetProvider>
            <DefaultContainer
                title="Solicitud de presupuesto"
                breadcrumbItem="Solicitud de presupuesto"
            >
                <StepHandle />
            </DefaultContainer>
        </PavilionBudgetProvider>
    );
};

export default PavilionBudget;
