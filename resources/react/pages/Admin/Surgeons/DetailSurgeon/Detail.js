import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../../components/default/DefaultContainer';
import { SurgeonContext } from '../../../../context/Admin/SurgeonContext';
import { useParams } from 'react-router-dom';
import useSurgeons from '../../../../hooks/useSurgeons';
import PersonalInformationSurgeon from '../../../components/PersonalInformation';
import AcademicBackgroundSurgeon from '../components/academicBackground/AcademicBackgroundSurgeon';
import WorkExperienceSurgeon from '../components/workExperience/WorkExperienceSurgeon';
import ScheduleSurgeonBlock from '../components/scheduleSurgeonBlock/ScheduleSurgeonBlock';
import SurgeonTeam from '../components/surgeonTeam/SurgeonTeam';
import DiscountSurgeonProcedure from '../components/discountSurgeonProcedure/DiscountSurgeonProcedure';

const Detail = () => {
    const { surgeon_id } = useParams();

    const { surgeon, getSurgeonId } = useSurgeons();

    useEffect(() => {
        getSurgeon();
    }, []);

    const getSurgeon = () => {
        getSurgeonId(surgeon_id);
    };

    const { showModalSurgeonEdit } = useContext(SurgeonContext);

    return (
        <div className="col-md-12">
            <DefaultContainer
                title="Cirujanos"
                breadcrumbItem="Gestión de Cirujanos"
                card
            >
                <div className="row">
                    <div className="col-md ">
                        <h4 className="mb-4">
                            Información personal del cirujano
                        </h4>
                    </div>
                    <div className="col text-right">
                        <div
                            onClick={() =>
                                showModalSurgeonEdit(surgeon_id, getSurgeon)
                            }
                            className="text-warning icon-pointer mx-2"
                            title="Editar"
                        >
                            Editar
                            <i className="ms-2 mdi mdi-pencil font-size-18" />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <PersonalInformationSurgeon data={surgeon} />
                </div>

                <DiscountSurgeonProcedure surgeon_id={surgeon_id} />

                <AcademicBackgroundSurgeon surgeon_id={surgeon_id} />

                <WorkExperienceSurgeon surgeon_id={surgeon_id} />

                <SurgeonTeam surgeon_id={surgeon_id} />

                {surgeon.is_block ? (
                    <ScheduleSurgeonBlock surgeon_id={surgeon_id} />
                ) : null}
            </DefaultContainer>
        </div>
    );
};

export default Detail;
