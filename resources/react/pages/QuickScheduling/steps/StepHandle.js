import React, { useContext } from 'react';
import { PavilionReservationContext } from '../../../context/PavilionReservation';
import {
    STEP_TEAM_SELECTION,
    STEP_PATIENT,
    STEP_SCHEDULE,
    STEP_PROCEDURE,
    STEP_OTHER_INFO,
    STEP_CONFIRMATION,
    STEP_REQUEST,
    STEP_SUPPLY,
    STEP_VERIFICATION_SCHEDULE,
} from '../../../context/PavilionReservation/data';

import DefaultCard from '../../../components/default/DefaultCard';
import Resume from './Resume';

import StepProcedures from './StepProcedures';
import StepSchedule from './StepSchedule';
import StepPatient from './StepPatient';
import StepSurgeonTeams from './StepSurgeonTeams';
import StepOtherInfo from './StepOtherInfo';
import StepConfirmation from './StepConfirmation';
import StepRequest from './StepRequest';
import StepSupplies from './StepSupplies';
import StepVerificationSchedule from './StepVerificationSchedule';

const StepHandle = () => {
    const { selectedStep } = useContext(PavilionReservationContext);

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
                    {selectedStep.tag === STEP_SUPPLY && <StepSupplies />}
                    {selectedStep.tag === STEP_PROCEDURE && <StepProcedures />}
                    {selectedStep.tag === STEP_PATIENT ? <StepPatient /> : null}
                    {selectedStep.tag === STEP_TEAM_SELECTION ? (
                        <StepSurgeonTeams />
                    ) : null}
                    {selectedStep.tag === STEP_OTHER_INFO ? (
                        <StepOtherInfo />
                    ) : null}
                    {selectedStep.tag === STEP_SCHEDULE ? (
                        <StepSchedule />
                    ) : null}
                    {selectedStep.tag === STEP_REQUEST ? <StepRequest /> : null}
                    {selectedStep.tag === STEP_CONFIRMATION ? (
                        <StepConfirmation />
                    ) : null}

                    {selectedStep.tag === STEP_VERIFICATION_SCHEDULE ? (<StepVerificationSchedule />) : null}
                </DefaultCard>
            </div>

            {(selectedStep.tag !== STEP_CONFIRMATION &&
                selectedStep.tag !== STEP_VERIFICATION_SCHEDULE &&
                selectedStep.tag !== STEP_PROCEDURE)
                ? (
                    <div className="col-md-4">
                        <Resume />
                    </div>
                ) : null}
        </div>
    );
};

export default StepHandle;
