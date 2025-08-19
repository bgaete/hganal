import React, { useContext, useEffect, useState } from 'react';
import DefaultModal from '../../components/default/DefaultModal';
import { setCleanInputError } from '../../helpers/forms';
import moment from 'moment';
import usePavilion from '../../hooks/usePavilion';
import { v4 as uuid } from 'uuid';
import usePavilionReservation from '../../hooks/usePavilionReservation';
import ModalEdit from '../Admin/PavilionRequest/steps/StepPavilionRequest/ModalEdit';
import PersonalInformationSurgeon from "./PersonalInformation";

const ModalInformationSlot = ({
    showModalInformationSlot,
    setShowModalInformationSlot,
    surgeon,
    patient
}) => {


    const handleClose = () => {
        setShowModalInformationSlot(false);
    };


    return (
        <>
            <DefaultModal
                title="Información Medico Paciente"
                show={showModalInformationSlot}
                handleClose={handleClose}
                centered
                size={'lg'}
            >
                <div className="container">
                    <div className="row">
                        <h2 className="text-center">Información del Cirujano</h2>
                        <div className="col-12">
                            <PersonalInformationSurgeon data={surgeon} />
                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <h2 className="text-center">Información del Paciente</h2>
                        <div className="col-12">
                            <PersonalInformationSurgeon data={patient} />
                        </div>
                    </div>
                </div>
            </DefaultModal>
        </>
    );
};

export default ModalInformationSlot;
