import React, { useContext, useEffect, useState } from 'react';
import CalendarPavilion from './CalendarPavilion';
import usePavilion from '../../../../../../hooks/usePavilion';
import { v4 as uuid } from 'uuid';

const SchedulePavilion = ({pavilions: propsPavilions, currentMonth, clinicId}) => {
    const { pavilions, getPavilions } = usePavilion();

    const [selectedPavilion, setSelectedPavilion] = useState([]);

    useEffect(() => {
        getPavilions().then();
    }, []);

    useEffect(() => {
        setSelectedPavilion(pavilions);
    }, [pavilions]);

    return (
        <div className="col-md-12">
            <CalendarPavilion pavilion={selectedPavilion} pavilions={propsPavilions} currentMonth={currentMonth} clinicId={clinicId} />
        </div>
    );
};

export default SchedulePavilion;
