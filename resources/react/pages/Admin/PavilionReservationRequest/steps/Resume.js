import React, { useContext, useEffect, useState } from 'react';
import { Accordion } from 'react-bootstrap';
import { PavilionReservationRequestContext } from '../../../../context/Admin/PavilionReservationRequest';

import DefaultCard from '../../../../components/default/DefaultCard';
import ResumeAccordionItem from '../components/ResumeAccordionItem';
import ResumeProcedures from './StepProcedures/ResumeProcedures';
import ResumeSchedule from './StepSchedule/ResumeSchedule';
import ResumePatient from './StepPatient/ResumePatient';
import ResumeSurgeonTeams from './StepSurgeonTeams/ResumeSurgeonTeams';
import ResumeOtherInfo from './StepOtherInfo/ResumeOtherInfo';
//import ResumePriceOthers from './StepOtherInfo/ResumePriceOthers';
import ResumePrice from './ResumePrice';
import { zip } from 'lodash';
import ResumeSupplies from './StepSupplies/ResumeSupplies';

const Resume = () => {
    const [render, setRender] = useState(true);

    const {
        selectedStep,
        selectedProcedures,
        selectedEvent,
        selectedOtherInfo,
        selectedPatient,
        selectedSurgeonTeams,
        selectedSupplies,
    } = useContext(PavilionReservationRequestContext);

    useEffect(() => {
        setRender(false);
        setTimeout(() => {
            setRender(true);
        }, 50); // parche feo, no lo hagan en sus casas
    }, [selectedStep]);

    return (
        <div>
            <DefaultCard cardTitle="Resumen">
                <div className="row" style={{ height: 'calc(100vh -  295px)' }}>
                    <div className="col-12 pavilion-schedule-scroll-box">
                        {render ? (
                            <Accordion defaultActiveKey={0} className="mb-3">
                                <ResumeAccordionItem
                                    eventKey={0}
                                    title="Precios"
                                >
                                    <ResumePrice />
                                </ResumeAccordionItem>
                            </Accordion>
                        ) : null}

                        {render ? (
                            <Accordion defaultActiveKey={selectedStep.id - 1}>
                                {selectedProcedures.length ? (
                                    <ResumeAccordionItem
                                        eventKey={0}
                                        title="Procedimientos"
                                    >
                                        <ResumeProcedures />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedSupplies.length ? (
                                    <ResumeAccordionItem
                                        eventKey={1}
                                        title="Insumos"
                                    >
                                        <ResumeSupplies />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedPatient ? (
                                    <ResumeAccordionItem
                                        eventKey={2}
                                        title="Datos Paciente"
                                    >
                                        <ResumePatient />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedSurgeonTeams.length ? (
                                    <ResumeAccordionItem
                                        eventKey={3}
                                        title="Datos Equipo"
                                    >
                                        <ResumeSurgeonTeams />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedOtherInfo ? (
                                    <ResumeAccordionItem
                                        eventKey={4}
                                        title="Datos Adicionales"
                                    >
                                        <ResumeOtherInfo />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedEvent ? (
                                    <ResumeAccordionItem
                                        eventKey={5}
                                        title="Agendamiento"
                                    >
                                        <ResumeSchedule />
                                    </ResumeAccordionItem>
                                ) : null}
                            </Accordion>
                        ) : null}
                    </div>
                </div>
            </DefaultCard>
            {/*<DefaultCard cardTitle="Resumen Precios">*/}
            {/*    <div className="row" style={{ height: 'calc(100vh -  295px)' }}>*/}
            {/*        <div className="col pavilion-schedule-scroll-box">*/}
            {/*            {render ? (*/}
            {/*                <Accordion defaultActiveKey={selectedStep.id - 1}>*/}
            {/*                            <ResumePriceSurgeries />*/}
            {/*                </Accordion>*/}
            {/*            ) : null}*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</DefaultCard>*/}
        </div>
    );
};

export default Resume;
