import React, { useContext, useEffect } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import { AuthContext } from '../../../context/AuthContext';
import useAdmins from '../../../hooks/useAdmins';
import useAssistants from '../../../hooks/useAssistants';
import useSurgeons from '../../../hooks/useSurgeons';
import PersonalInformation from '../../components/PersonalInformation';
import { AdminContext } from '../../../context/Admin/AdminContext';
import { AssistantContext } from '../../../context/Admin/AssistantContext';
import { SurgeonContext } from '../../../context/Admin/SurgeonContext';
import AcademicBackgroundSurgeon from '../../Admin/Surgeons/components/academicBackground/AcademicBackgroundSurgeon';
import WorkExperienceSurgeon from '../../Admin/Surgeons/components/workExperience/WorkExperienceSurgeon';
import SurgeonTeam from '../../Admin/Surgeons/components/surgeonTeam/SurgeonTeam';

const ContainerInformation = () => {
    const { auth } = useContext(AuthContext);
    const { showModalAssistantEdit } = useContext(AssistantContext);
    const { getAdminId, admin } = useAdmins();
    const { getAssistantId, assistant } = useAssistants();
    const { getSurgeonId, surgeon } = useSurgeons();
    const { showModalAdminEdit } = useContext(AdminContext);
    const { showModalSurgeonEdit } = useContext(SurgeonContext);

    useEffect(() => {
        index();
    }, [auth]);

    const index = () => {
        if (auth.userType === 'admin') {
            getAdminId(auth.id);
        } else if (auth.userType === 'surgeon') {
            getSurgeonId(auth.id);
        } else if (auth.userType === 'assistant') {
            if (auth.surgeonSelected && auth.surgeonSelected.id) {
                getSurgeonId(auth.surgeonSelected.id);
            } else {
                getAssistantId(auth.id);
            }
        }
    };

    return (
        <DefaultContainer
            title="Information Perfil"
            breadcrumbItem="Information Perfil"
        >
            <div className="row">
                <div className="col-md ">
                    <h4 className="mb-4">Información personal</h4>
                </div>
                <div className="col text-right">
                    <span
                        onClick={() => {
                            auth && auth.userType === 'admin'
                                ? showModalAdminEdit(auth.id, index)
                                : auth && auth.userType === 'surgeon'
                                ? showModalSurgeonEdit(auth.id, index)
                                : auth && auth.userType === 'assistant'
                                ? auth.surgeonSelected &&
                                  window.location.href.indexOf(
                                      'profile/surgeon'
                                  ) > -1
                                    ? showModalSurgeonEdit(
                                          auth.surgeonSelected.id,
                                          index
                                      )
                                    : showModalAssistantEdit(auth.id, index)
                                : null;
                        }}
                        className="text-warning icon-pointer mx-2"
                        title="Editar"
                    >
                        <i className="mdi mdi-pencil font-size-18" />
                        Editar
                    </span>
                </div>
            </div>
            {auth && auth.userType === 'admin' ? (
                <PersonalInformation data={admin} isChangePassword={true} />
            ) : auth && auth.userType === 'surgeon' && surgeon.id ? (
                <>
                    <PersonalInformation
                        data={surgeon}
                        isChangePassword={true}
                    />

                    <AcademicBackgroundSurgeon surgeon_id={surgeon.id} />

                    <WorkExperienceSurgeon surgeon_id={surgeon.id} />

                    <SurgeonTeam surgeon_id={surgeon.id} />
                </>
            ) : auth && auth.userType === 'assistant' ? (
                <>
                    {auth.surgeonSelected &&
                    window.location.href.indexOf('profile/surgeon') > -1 ? (
                        <>
                            <PersonalInformation
                                data={surgeon}
                                isChangePassword={false}
                            />

                            <AcademicBackgroundSurgeon
                                surgeon_id={auth.surgeonSelected.id}
                            />

                            <WorkExperienceSurgeon
                                surgeon_id={auth.surgeonSelected.id}
                            />

                            <SurgeonTeam surgeon_id={auth.surgeonSelected.id} />
                        </>
                    ) : (
                        <PersonalInformation
                            data={assistant}
                            isChangePassword={true}
                        />
                    )}
                </>
            ) : null}
        </DefaultContainer>
    );
};

export default ContainerInformation;
