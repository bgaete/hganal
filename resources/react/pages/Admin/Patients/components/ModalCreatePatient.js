import React, { useState, useContext } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormPatient from './FormPatient';
import { PatientContext } from '../../../../context/Admin/PatientContext';
import { ServiceAdmin } from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import usePatients from '../../../../hooks/usePatients';
import moment from 'moment';
import { getFormData } from '../../../../helpers/globalUtils';

const ModalCreatePatient = () => {
    const formId = 'patients-create-';

    const {
        showingModalPatientCreate,
        hideModalPatientCreate,
        onSuccessPatientCreate,
    } = useContext(PatientContext);

    const defaultData = {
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

    const { setLoadingPatients } = usePatients();

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    const store = () => {
        setSending(true);

        let formData = getFormData(data);

        fetch(ServiceAdmin.PATIENTS.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data && data.status == 'success') {
                    toastr.success('Paciente registrado correctamente.');
                    onSuccessPatientCreate();
                    handleClose();
                } else {
                    if (data.status == 'fields_validation') {
                        Object.entries(data.data).forEach(
                            (itemPatient, key) => {
                                setInputError(
                                    itemPatient[0],
                                    itemPatient[1][0]
                                );
                            }
                        );
                    }
                    toastr.error(data.message);
                    setSending(false);
                }
            });
    };

    const handleClose = () => {
        console.log('close');
        hideModalPatientCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Paciente"
            show={showingModalPatientCreate}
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
            <FormPatient
                data={data}
                setData={setData}
                formId={formId}
                showInputPassword={true}
            />
        </DefaultModal>
    );
};

export default ModalCreatePatient;
