import React, { useEffect, useState } from 'react';
import CalendarPavilion from './CalendarPavilion';

const SchedulePavilion = ({ pavilions, currentMonth, clinicId }) => {

    return (
        <div className="col-md-12">
             <CalendarPavilion pavilions={pavilions} currentMonth={currentMonth} clinicId={clinicId} />
        </div>
    );
};

export default SchedulePavilion;
