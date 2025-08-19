import React from 'react';
import SurgeonProvider from '../../../../context/Admin/SurgeonContext';
import Detail from './Detail';
import ModalEditSurgeon from '../components/personalInformation/ModalEditSurgeon';
import ModalEditAcademicBackground from '../components/academicBackground/ModalEditAcademicBackground';
import ModalCreateAcademicBackground from '../components/academicBackground/ModalCreateAcademicBackground';
import ModalEditWorkExperience from '../components/workExperience/ModalEditWorkExperience';
import ModalCreateWorkExperience from '../components/workExperience/ModalCreateWorkExperience';
import ModalCreateSurgeonTeam from '../components/surgeonTeam/ModalCreateSurgeonTeam';
import ModalEditSurgeonTeam from '../components/surgeonTeam/ModalEditSurgeonTeam';
import ModalCreateDiscountSurgeonProcedure from '../components/discountSurgeonProcedure/ModalCreateDiscountSurgeonProcedure';
import PavilionReservationRequestProvider from '../../../../context/Admin/PavilionReservationRequest';
import ModalEditDiscountSurgeonProcedure from '../components/discountSurgeonProcedure/ModalEditDiscountSurgeonProcedure';

const Surgeons = () => {
    return (
        <>
            <SurgeonProvider>
                <Detail />
                <ModalEditSurgeon />
                <ModalEditAcademicBackground />
                <ModalCreateAcademicBackground />
                <ModalCreateDiscountSurgeonProcedure />
                <ModalEditDiscountSurgeonProcedure />
                <ModalEditSurgeonTeam />
                <ModalCreateSurgeonTeam />
                <ModalEditWorkExperience />
                <ModalCreateWorkExperience />
            </SurgeonProvider>
        </>
    );
};

export default Surgeons;
