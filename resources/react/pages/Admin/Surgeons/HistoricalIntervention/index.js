import React from 'react';
import SurgeonProvider from '../../../../context/Admin/SurgeonContext';
import HistoricalIntervention from './HistoricalIntervention';

const HistoricalInterventionSurgeon = () => {
    return (
        <SurgeonProvider>
            <HistoricalIntervention />
        </SurgeonProvider>
    );
};

export default HistoricalInterventionSurgeon;
