import React, { useContext } from 'react';
import {
    STEP_PATIENT,
    STEP_PROCEDURE,
    STEP_OTHER_INFO,
    STEP_CONFIRMATION,
    STEP_REQUEST,
    STEP_SURGEON,
    STEP_TEAM_SELECTION,
    STEP_SUPPLY,
} from '../../../../context/Admin/PavilionReservationRequest/data';

import DefaultCard from '../../../../components/default/DefaultCard';
import Resume from './Resume';
import StepProcedures from './StepProcedures';
import StepPatient from './StepPatient';
import StepOtherInfo from './StepOtherInfo';
import StepConfirmation from './StepConfirmation';
import StepRequest from './StepRequest';
import StepSurgeon from './StepSurgeon';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';
import StepSurgeonTeams from '../../../Admin/PavilionReservationRequest/steps/StepSurgeonTeams';
import { STEP_SCHEDULE } from '../../../../context/PavilionReservation/data';
import StepSchedule from '../../../Admin/PavilionReservationRequest/steps/StepSchedule';
import StepSupplies from './StepSupplies';

const StepHandle = () => {
    const { selectedStep } = useContext(PavilionReservationRequestContext);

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
                    {selectedStep.tag === STEP_REQUEST ? <StepRequest /> : null}
                    {selectedStep.tag === STEP_CONFIRMATION ? (
                        <StepConfirmation />
                    ) : null}
                    {selectedStep.tag === STEP_SCHEDULE ? (
                        <StepSchedule />
                    ) : null}
                    {selectedStep.tag === STEP_TEAM_SELECTION ? (
                        <StepSurgeonTeams />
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
