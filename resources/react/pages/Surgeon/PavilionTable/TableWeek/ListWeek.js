import React from 'react';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import SchedulePavilion from './Components/SchedulePavilion';

const ListWeek = ({ pavilions, currentMonth, clinicId }) => {
    return (
        <DefaultContainer
            title="Pabellones comprometidos"
            breadcrumbItem="Tabla semanal"
            card
        >
             <SchedulePavilion 
                pavilions={pavilions}
                currentMonth={currentMonth}
                clinicId={clinicId}
            />
        </DefaultContainer>
    );
};

export default ListWeek;
