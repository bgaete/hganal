import React, { useContext, useEffect, useState } from 'react';
import SchedulePavilion from './Components/SchedulePavilion';
import { STEP_PAVILION_REQUEST } from '../../../../../context/Admin/PavilionRequestContext/data';
import { PavilionRequestContext } from '../../../../../context/Admin/PavilionRequestContext';

const List = () => {
    const { setStep } = useContext(PavilionRequestContext);

    const prevStep = () => {
        setStep(STEP_PAVILION_REQUEST);
    };
    return (
        <>
            <SchedulePavilion />
            <div className="col-12 text-right mt-4">
                <button
                    className="btn btn-outline-primary me-3"
                    onClick={prevStep}
                >
                    <i className="fa fa-chevron-left" /> Volver
                </button>
            </div>
        </>
    );
};

export default List;
