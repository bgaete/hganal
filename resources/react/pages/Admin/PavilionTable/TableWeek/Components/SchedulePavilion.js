import React, { useContext, useEffect, useState } from 'react';
import CalendarPavilion from './CalendarPavilion';
import { v4 as uuid } from 'uuid';

const SchedulePavilion = ({pavilions, currentMonth, clinicId}) => {

    console.log('pavilions', pavilions);

    return (
        <div className="col-md-12">
            <CalendarPavilion pavilions={pavilions} currentMonth={currentMonth} clinicId={clinicId} />
        </div>
    );
};

export default SchedulePavilion;
