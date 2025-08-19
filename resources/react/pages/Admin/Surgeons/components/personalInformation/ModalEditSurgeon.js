import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import FormSurgeon from './FormSurgeon';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import { ServiceAdmin } from '../../../../../services/Service';
import LazyLoading from '../../../../../components/LazyLoading';
import useSurgeons from '../../../../../hooks/useSurgeons';

const ModalEditSurgeon = () => {
    const formId = 'surgeons-edit-';
    const {
        loadingUpdateSurgeonId,
        updateSurgeonId,
        surgeon,
        setSurgeon,
        loadingSurgeonId,
        setLoadingSurgeonId,
        getSurgeonId,
    } = useSurgeons();

    const defaultSurgeon = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        is_block: false,
        email: '',
        address: '',
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: null,
        photo: '',
        clinics: [],
        clinics_preferred: '',
    };

    const {
        showingModalSurgeonEdit,
        hideModalSurgeonEdit,
        surgeonId,
        onSuccessSurgeonEdit,
    } = useContext(SurgeonContext);

    useEffect(() => {
        if (surgeonId) {
            edit();
        }
    }, [surgeonId]);

    const edit = () => {
        getSurgeonId(surgeonId);
    };

    const update = () => {
        updateSurgeonId(surgeon, surgeonId, onSuccessSurgeonEdit, handleClose);
    };

    const handleClose = () => {
        hideModalSurgeonEdit();
        setSurgeon(defaultSurgeon);
    };

    const onExited = () => {
        setSurgeon(defaultSurgeon);
        setLoadingSurgeonId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${surgeon ? surgeon.first_name : ''}`}
            show={showingModalSurgeonEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateSurgeonId ? (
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
            {loadingSurgeonId ? (
                <FormSurgeon
                    data={surgeon}
                    setData={setSurgeon}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditSurgeon;
