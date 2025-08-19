import React, { useContext, useEffect } from 'react';
import AdminProvider from '../../context/Admin/AdminContext';
import SurgeonProvider from '../../context/Admin/SurgeonContext';
import AssistantProvider from '../../context/Admin/AssistantContext';
import ContainerInformation from './components/ContainerInformation';
import ModalEditAdmin from './components/Admin/ModalEditAdmin';
import ModalEditSurgeon from './components/Surgeon/ModalEditSurgeon';
import ModalEditAssistant from './components/Assistant/ModalEditAssistant';
import ModalEditAcademicBackground from '../Admin/Surgeons/components/academicBackground/ModalEditAcademicBackground';
import ModalEditWorkExperience from '../Admin/Surgeons/components/workExperience/ModalEditWorkExperience';
import ModalEditSurgeonTeam from '../Admin/Surgeons/components/surgeonTeam/ModalEditSurgeonTeam';
import ModalCreateAcademicBackground from '../Admin/Surgeons/components/academicBackground/ModalCreateAcademicBackground';
import ModalCreateWorkExperience from '../Admin/Surgeons/components/workExperience/ModalCreateWorkExperience';
import ModalCreateSurgeonTeam from '../Admin/Surgeons/components/surgeonTeam/ModalCreateSurgeonTeam';
import ChangePasswordModal from './components/ChangePasswordModal';

const Profile = () => {
    return (
        <AdminProvider>
            <SurgeonProvider>
                <AssistantProvider>
                    <ChangePasswordModal />
                    <ModalEditAdmin />
                    <ModalEditAssistant />
                    <ModalEditSurgeon />
                    <ModalEditAcademicBackground />
                    <ModalEditWorkExperience />
                    <ModalEditSurgeonTeam />
                    <ModalCreateAcademicBackground />
                    <ModalCreateWorkExperience />
                    <ModalCreateSurgeonTeam />
                    <ContainerInformation />
                </AssistantProvider>
            </SurgeonProvider>
        </AdminProvider>
    );
};

export default Profile;
