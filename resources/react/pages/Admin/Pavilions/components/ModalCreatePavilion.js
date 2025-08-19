import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import { ServiceAdmin } from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import usePavilions from '../../../../hooks/usePavilion';
import FormPavilion from './FormPavilion';
import { getFormData } from '../../../../helpers/globalUtils';

const ModalCreatePavilion = () => {
    const formId = 'pavilions-create-';
    const { showingModalPavilionCreate, hideModalPavilionCreate, onSuccessPavilionCreate } = useContext(PavilionContext);

    const defaultData = {
        name: '',
        code: '',
        description: '',
        clinic_id: '',
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    // Lógica de validación de formulario
    const validateForm = () => {
        const dataFormValidator = Object.entries(data).map(([key, value]) => ({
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

    // Envío de los datos del formulario
    const store = () => {
        if (sending) return;

        setSending(true);

        if (!validateForm()) {
            setSending(false);
            return;
        }

        const formData = getFormData(data);

        fetch(ServiceAdmin.PAVILION.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((responseData) => {
                setSending(false);
                if (responseData.status === 'success') {
                    toastr.success('Pabellón registrado correctamente.');
                    onSuccessPavilionCreate();
                    handleClose();
                } else {
                    toastr.error(responseData.data.pavilion.message || 'Error al registrar el pabellón');
                }
            })
            .catch(() => {
                setSending(false);
                toastr.error('Hubo un problema al guardar el pabellón');
            });
    };

    // Cerrar modal y resetear formulario
    const handleClose = () => {
        hideModalPavilionCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Pabellón"
            show={showingModalPavilionCreate}
            handleClose={handleClose}
            centered
            size="lg"
            actionButton={
                <button
                    type="button"
                    className={`waves-effect btn btn-primary btn-sm ${sending ? 'disabled' : ''}`}
                    onClick={store}
                    disabled={sending}
                >
                    {sending ? (
                        <>
                            <i className="bx bx-loader bx-spin align-middle" /> Guardando...
                        </>
                    ) : (
                        <>
                            <i className="fa fa-save" /> Guardar
                        </>
                    )}
                </button>
            }
        >
            <FormPavilion
                data={data}
                setData={setData}
                formId={formId}
            />
        </DefaultModal>
    );
};

export default ModalCreatePavilion;
