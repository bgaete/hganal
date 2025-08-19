import React, { useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormPatient from './FormPatient';
import { PatientContext } from '../../../../context/Admin/PatientContext';
import LazyLoading from '../../../../components/LazyLoading';
import usePatients from '../../../../hooks/usePatients';

const ModalEditPatient = () => {
    const formId = 'patients-edit-';
    const {
        loadingUpdatePatientId,
        updatePatientId,
        patient,
        setPatient,
        loadingPatientId,
        setLoadingPatientId,
        getPatientId,
    } = usePatients();

    const defaultPatient = {
        id: '',
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        address: '',
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: '',
        age: '',
        full_name: '',
        is_active: true,
    };

    const {
        showingModalPatientEdit,
        hideModalPatientEdit,
        patientId,
        onSuccessPatientEdit,
    } = useContext(PatientContext);

    useEffect(() => {
        if (patientId) {
            edit();
        }
    }, [patientId]);

    const edit = () => {
        getPatientId(patientId);
    };

    const update = () => {
        updatePatientId(patient, patientId, onSuccessPatientEdit, handleClose);
    };

    const handleClose = () => {
        hideModalPatientEdit();
        setPatient(defaultPatient);
    };

    const onExited = () => {
        setPatient(defaultPatient);
        setLoadingPatientId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${patient ? patient.first_name : ''}`}
            show={showingModalPatientEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdatePatientId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Actualizar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={update}
                    >
                        <i className=" fa fa-save" /> Actualizar
                    </button>
                )
            }
        >
            {loadingPatientId ? (
                <LazyLoading height={200} />
            ) : (
                <FormPatient
                    data={patient}
                    setData={setPatient}
                    formId={formId}
                />
            )}
        </DefaultModal>
    );
};

export default ModalEditPatient;
