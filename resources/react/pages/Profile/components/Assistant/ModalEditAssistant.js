import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormAssistant from './FormAssistant';
import { AssistantContext } from '../../../../context/Admin/AssistantContext';
import { ServiceAdmin } from '../../../../services/Service';
import LazyLoading from '../../../../components/LazyLoading';
import useAssistants from '../../../../hooks/useAssistants';

const ModalEditAssistant = () => {
    const formId = 'assistants-edit-';
    const {
        loadingUpdateAssistantId,
        updateAssistantId,
        assistant,
        setAssistant,
        loadingAssistantId,
        setLoadingAssistantId,
        getAssistantId,
    } = useAssistants();

    const defaultAssistant = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        phone_code: '+56',
        phone: '',
    };

    const {
        showingModalAssistantEdit,
        hideModalAssistantEdit,
        assistantId,
        onSuccessAssistantEdit,
    } = useContext(AssistantContext);

    useEffect(() => {
        if (assistantId) {
            edit();
        }
    }, [assistantId]);

    const edit = () => {
        getAssistantId(assistantId);
    };

    const update = () => {
        updateAssistantId(
            assistant,
            assistantId,
            onSuccessAssistantEdit,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalAssistantEdit();
        setAssistant(defaultAssistant);
    };

    const onExited = () => {
        setAssistant(defaultAssistant);
        setLoadingAssistantId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${assistant ? assistant.first_name : ''}`}
            show={showingModalAssistantEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateAssistantId ? (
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
            {loadingAssistantId ? (
                <FormAssistant
                    data={assistant}
                    setData={setAssistant}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditAssistant;
