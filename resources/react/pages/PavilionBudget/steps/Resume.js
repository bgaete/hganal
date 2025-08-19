import React, { useContext, useEffect, useState } from 'react';
import { Accordion } from 'react-bootstrap';
import { PavilionBudgetContext } from '../../../context/PavilionBudget';

import DefaultCard from '../../../components/default/DefaultCard';
import ResumeAccordionItem from '../components/ResumeAccordionItem';
import ResumeProcedures from './StepProcedures/ResumeProcedures';
import ResumePatient from './StepPatient/ResumePatient';
import ResumeOtherInfo from './StepOtherInfo/ResumeOtherInfo';
import ResumePrice from './ResumePrice';
import ResumeSupplies from '../../Admin/PavilionBudget/steps/StepSupplies/ResumeSupplies';

const Resume = () => {
    const [render, setRender] = useState(true);

    const {
        selectedStep,
        selectedProcedures,
        selectedSupplies,
        selectedEvent,
        selectedOtherInfo,
        selectedPatient,
    } = useContext(PavilionBudgetContext);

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
                                        eventKey={1}
                                        title="Datos Paciente"
                                    >
                                        <ResumePatient />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedOtherInfo ? (
                                    <ResumeAccordionItem
                                        eventKey={3}
                                        title="Datos Adicionales"
                                    >
                                        <ResumeOtherInfo />
                                    </ResumeAccordionItem>
                                ) : null}

                                {selectedEvent ? (
                                    <ResumeAccordionItem
                                        eventKey={4}
                                        title="Agendamiento"
                                    ></ResumeAccordionItem>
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
