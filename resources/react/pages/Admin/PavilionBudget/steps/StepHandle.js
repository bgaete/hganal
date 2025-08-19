import React, { useContext } from 'react';
import { PavilionBudgetContext } from '../../../../context/PavilionBudget';
import {
    STEP_PATIENT,
    STEP_PROCEDURE,
    STEP_OTHER_INFO,
    STEP_CONFIRMATION,
    STEP_SURGEON,
} from '../../../../context/PavilionBudget/data';

import DefaultCard from '../../../../components/default/DefaultCard';
import Resume from './Resume';
import StepProcedures from './StepProcedures';
import StepPatient from './StepPatient';
import StepOtherInfo from './StepOtherInfo';
import StepConfirmation from './StepConfirmation';
import StepSurgeon from './StepSurgeon';
import { STEP_SUPPLY } from '../../../../context/Admin/PavilionReservationRequest/data';
import StepSupplies from './StepSupplies';

const StepHandle = () => {
    const { selectedStep } = useContext(PavilionBudgetContext);

    return (
        <div className="row">
            <div className="col-md">
                <DefaultCard cardTitle={selectedStep.title}>
                    {selectedStep.description ? (
                        <p className="card-text font-12">
                            {selectedStep.description}
                        </p>
                    ) : null}
                    <hr />
                    {selectedStep.tag === STEP_SUPPLY ? <StepSupplies /> : null}
                    {selectedStep.tag === STEP_SURGEON ? <StepSurgeon /> : null}
                    {selectedStep.tag === STEP_PROCEDURE ? (
                        <StepProcedures />
                    ) : null}
                    {selectedStep.tag === STEP_PATIENT ? <StepPatient /> : null}
                    {selectedStep.tag === STEP_OTHER_INFO ? (
                        <StepOtherInfo />
                    ) : null}
                    {selectedStep.tag === STEP_CONFIRMATION ? (
                        <StepConfirmation />
                    ) : null}
                </DefaultCard>
            </div>

            {selectedStep.tag !== STEP_CONFIRMATION ? (
                <div className="col-md-4">
                    <Resume />
                </div>
            ) : null}
        </div>
    );
};

export default StepHandle;
