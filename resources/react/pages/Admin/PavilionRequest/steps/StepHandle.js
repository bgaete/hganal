import React, { useContext } from 'react';
import DefaultCard from '../../../../components/default/DefaultCard';
import {
    STEP_PAVILION_REQUEST,
    STEP_PAVILION_SCHEDULE,
} from '../../../../context/Admin/PavilionRequestContext/data';
import StepPavilionRequest from '../../PavilionRequest/steps/StepPavilionRequest';
import StepPavilionSchedule from '../../PavilionRequest/steps/StepPavilionSchedule';
import { PavilionRequestContext } from '../../../../context/Admin/PavilionRequestContext';

const StepHandle = () => {
    const { selectedStep } = useContext(PavilionRequestContext);

    return (
        <div className="row">
            <div className="col-md">
                <DefaultCard cardTitle={selectedStep.description}>
                    <hr />
                    {selectedStep.tag === STEP_PAVILION_REQUEST ? (
                        <StepPavilionRequest />
                    ) : null}
                    {selectedStep.tag === STEP_PAVILION_SCHEDULE ? (
                        <StepPavilionSchedule />
                    ) : null}
                </DefaultCard>
            </div>
        </div>
    );
};

export default StepHandle;
