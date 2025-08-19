import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { getFormData } from '../helpers/globalUtils';
const useAssistants = () => {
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

    const [loadingAssistants, setLoadingAssistants] = useState(false);
    const [optionPermissions, setOptionPermissions] = useState([]);
    const [loadingSurgeons, setLoadingSurgeons] = useState(false);
    const [surgeons, setSurgeons] = useState([]);
    const [assistants, setAssistants] = useState([]);
    const [loadingAssistantId, setLoadingAssistantId] = useState(false);
    const [loadingUpdateAssistantId, setLoadingUpdateAssistantId] =
        useState(false);
    const [assistant, setAssistant] = useState(defaultAssistant);

    const getAssistants = async () => {
        fetch(ServiceAdmin.ASSISTANTS.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAssistants(data.data.assistants);
                }
                setLoadingAssistants(true);
            });
        setLoadingAssistants(false);
    };

    const getSurgeonsWithoutAssistant = async () => {
        fetch(ServiceAdmin.SURGEON_ASSISTANT.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                const option = [];
                if (data.status === 'success') {
                    data.data.surgeons.map((item) => {
                        option.push({
                            value: item.id,
                            label: item.id_number + '  |  ' +                     
                            (() => {
                                const firstNameParts = (item.first_name || '').trim().split(/\s+/);
                                return firstNameParts.length === 1
                                  ? [item.first_name, item.last_name, item.second_last_name].filter(Boolean).join(' ')
                                  : item.first_name;
                            })(),
                        });
                    });
                    setSurgeons(option);
                }
            });
    };

    const getAssistantId = (assistantId) => {
        fetch(ServiceAdmin.ASSISTANTS.SHOW.replace(':id', assistantId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAssistant(data.data.assistant);
                    setLoadingAssistantId(true);
                }
            });
        setLoadingAssistantId(false);
    };

    const getPermissionAssistant = () => {
        fetch(ServiceAdmin.ASSISTANTS.PERMISSIONS, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setOptionPermissions(data.data.permissions);
                }
            });
    }

    const destroyAssistant = (id, name = 'este registro') => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                'Si eliminas <b>' +
                name +
                '</b>, la información será irrecuperable.',
            icon: 'warning',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            setLoadingAssistants(true);
            if (result.value) {
                fetch(ServiceAdmin.ASSISTANTS.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Asistente eliminado correctamente.'
                            );
                            getAssistants().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el asistente.'
                            );
                            getAssistants().then();
                        }
                    });
            }
        });
        setLoadingAssistants(false);
    };

    const updateAssistantId = (
        assistantUpdate,
        assistantId,
        onSuccessAssistantEdit = null,
        handleClose = null
    ) => {
        setLoadingAssistants(false);
        setLoadingAssistantId(true);
        let formData = getFormData(assistantUpdate);

        fetch(ServiceAdmin.ASSISTANTS.UPDATE.replace(':id', assistantId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_assistant) => {
                setLoadingAssistants(true);
                if (_assistant.status === 'success') {
                    toastr.success('Asistente Actualizado.');
                    onSuccessAssistantEdit();
                    handleClose();
                }
            });

        setLoadingAssistantId(false);
    };

    return {
        assistants,
        surgeons,
        assistant,
        setAssistant,
        loadingAssistantId,
        setLoadingAssistantId,
        setLoadingAssistants,
        getAssistants,
        getSurgeonsWithoutAssistant,
        getPermissionAssistant,
        getAssistantId,
        destroyAssistant,
        updateAssistantId,
        optionPermissions,
        loadingUpdateAssistantId,
        loadingAssistants,
        loadingSurgeons,
    };
};

export default useAssistants;
