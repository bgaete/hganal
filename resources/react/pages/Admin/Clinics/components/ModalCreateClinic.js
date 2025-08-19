import React, { useState, useContext } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import { ClinicContext } from '../../../../context/Admin/ClinicContext';
import { ServiceAdmin } from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import FormClinic from './FormClinic';
import { getFormData } from '../../../../helpers/globalUtils';

const ModalCreateClinic = () => {
    const formId = 'clinics-create-';

    const {
        showingModalClinicCreate,
        hideModalClinicCreate,
        onSuccessClinicCreate,
    } = useContext(ClinicContext);

    const defaultData = {
        id: '',
        name: '',
        address: '',
        phone: '',
        email: '',
        abreviation: '',
        color: '',
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    const validateForm = () => {
        const requiredFields = ['name', 'abreviation', 'email'];
        const dataFormValidator = Object.entries(data)
            .filter(([key]) => requiredFields.includes(key)) 
            .map(([key, value]) => ({
                value,
                key,
                rules: [{ required: 'El dato es requerido' }],
            }));
    
        const validator = formValidator(dataFormValidator);
    
        if (!validator.isValid) {
            validator.errors.forEach(({ key, message }) => {
                setInputError(key, message);
            });
            return false;
        }
    
        return true;
    };
    
    const store = async () => {
        if (!validateForm()) {
            toastr.warning('Por favor, complete todos los campos requeridos.');
            return; 
        }
    
        setSending(true);
        const formData = getFormData(data);
    
        try {
            const response = await fetch(ServiceAdmin.CLINICS.STORE, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
    
            const result = await response.json();
            if (result.status === 'success') {
                toastr.success('Clínica registrada correctamente.');
                if (onSuccessClinicCreate) onSuccessClinicCreate();
                handleClose();
            } else {
                toastr.error(result.data?.clinic?.message || 'Error al registrar la clínica.');
            }
        } catch (error) {
            console.error('Error al guardar clínica:', error);
            toastr.error('Ocurrió un error al intentar registrar la clínica.');
        } finally {
            setSending(false);
        }
    };

    const handleClose = () => {
        hideModalClinicCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nueva Clínica"
            show={showingModalClinicCreate}
            handleClose={handleClose}
            centered
            actionButton={
                sending ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" /> Guardar
                    </button>
                ) : (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm"
                        onClick={store}
                    >
                        <i className="fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <FormClinic data={data} setData={setData} formId={formId} />
        </DefaultModal>
    );
};

export default ModalCreateClinic;
