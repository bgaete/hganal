import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import FormSurgeon from './FormSurgeon';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import { ServiceAdmin } from '../../../../../services/Service';
import moment from 'moment';
import { getFormData } from '../../../../../helpers/globalUtils';
import { setInputError } from '../../../../../helpers/forms';

const ModalCreateSurgeon = () => {
    const formId = 'surgeons-create-';

    const {
        showingModalSurgeonCreate,
        hideModalSurgeonCreate,
        onSuccessSurgeonCreate,
    } = useContext(SurgeonContext);
    

    const defaultData = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        acronym: '',
        second_last_name: '',
        clinics: [],
        is_block: false,
        email: '',
        password: '',
        address: '',
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: '',
        photo: '',
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);
    
    const store = () => {
        setSending(true);

        let formData = getFormData(data);

        fetch(ServiceAdmin.SURGEONS.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success' && data.data.surgeon.status) {
                    toastr.success('Cirujano registrado correctamente.');
                    onSuccessSurgeonCreate();
                    handleClose();
                } else {
                    if (data.data.surgeon) {
                        toastr.error(data.data.surgeon.message);
                    }
                }
                if (
                    data.status === 'validate' ||
                    data.status === 'fields_validation'
                ) {
                    for (const error in data.data) {
                        setInputError(error, data.data[error][0]);
                    }
                }
            });

        setSending(false);
    };

    const handleClose = () => {
        hideModalSurgeonCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Cirujano"
            show={showingModalSurgeonCreate}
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
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <FormSurgeon
                data={data}
                setData={setData}
                formId={formId}
                showInputPassword={true}
            />
        </DefaultModal>
    );
};

export default ModalCreateSurgeon;
