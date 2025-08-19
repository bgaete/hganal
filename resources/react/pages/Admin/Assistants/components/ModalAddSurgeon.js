import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import { AssistantContext } from '../../../../context/Admin/AssistantContext';
import DefaultTable from '../../../../components/default/DefaultTable';
import useAssistants from '../../../../hooks/useAssistants';
import Select from 'react-select';
import { ServiceAdmin } from '../../../../services/Service';
import useAssistantSugeon from '../../../../hooks/useAssistantSurgeon';

const ModalAddSurgeon = () => {
    const {
        showingModalAddSurgeon,
        hideModalAddSurgeon,
        onSuccessAddSurgeon,
        assistantId,
    } = useContext(AssistantContext);

    const { surgeons, getSurgeonsWithoutAssistant } = useAssistants();

    const { optionSurgeons, setOptionSurgeons, getSurgeons } =
        useAssistantSugeon();

    useEffect(() => {
        index();
        indexSurgeon();
    }, [assistantId]);

    const index = () => {
        getSurgeonsWithoutAssistant().then();
    };

    const indexSurgeon = () => {
        if (assistantId) {
            getSurgeons(assistantId).then();
        }
    };

    const handleChange = (selectedOption) => {
        setOptionSurgeons(selectedOption);
    };

    const defaultData = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        password: '',
        phone_code: '+56',
        phone: '',
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    const saveSurgeon = () => {
        const optionSurgeonIds = [];
        optionSurgeons.map((item) => {
            optionSurgeonIds.push(item.value);
        });

        fetch(ServiceAdmin.ASSISTANTS.SAVE_SURGEON, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_assistant: assistantId,
                ids_surgeon: optionSurgeonIds,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success' && data.data.assistant) {
                    toastr.success('Cirujanos agregados correctamente.');
                    onSuccessAddSurgeon();
                    handleClose();
                } else {
                    toastr.error('Cirujano ya se encuentra registrado');
                }
            });

        setSending(false);
    };

    const handleClose = () => {
        hideModalAddSurgeon();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Agregar Cirujano"
            show={showingModalAddSurgeon}
            handleClose={handleClose}
            centered
            size="lg"
            actionButton={
                sending ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={saveSurgeon}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <div>
                <Select
                    value={optionSurgeons}
                    options={surgeons}
                    onChange={handleChange}
                    isMulti
                    className="basic-multi-select"
                    classNamePrefix="select"
                />
            </div>
        </DefaultModal>
    );
};

export default ModalAddSurgeon;
