import React, { useState, useContext } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormAssistant from './FormAssistant';
import { AssistantContext } from '../../../../context/Admin/AssistantContext';
import {
    ServiceAdmin,
    ServicePavilionBudget,
} from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import useAssistants from '../../../../hooks/useAssistants';
import { getFormData } from '../../../../helpers/globalUtils';
// Usando toastr global que ya está disponible en el proyecto

const ModalCreateAssistant = () => {
    const formId = 'assistants-create-';

    const {
        showingModalAssistantCreate,
        hideModalAssistantCreate,
        onSuccessAssistantCreate,
    } = useContext(AssistantContext);

    // Mantener campos separados para compatibilidad con FormAssistant
    // Solo first_name será requerido, los otros opcionales
    const defaultData = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '', // Requerido - Nombre principal
        last_name: '', // Opcional - Apellido paterno  
        second_last_name: '', // Opcional - Apellido materno
        email: '',
        password: '',
        phone_code: '+56',
        phone: '',
    };

    const { setLoadingAssistants } = useAssistants();

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    const emailValidate = async (email) => {
        try {
            const response = await fetch(
                ServicePavilionBudget.VALIDATION_EMAIL.replace(':email', email),
                {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                }
            );
            
            if (!response.ok) {
                throw new Error('Error en la validación del email');
            }
            
            const data = await response.json();
            
            // Si data.data es true, significa que el email YA EXISTE
            if (data.status === 'success' && data.data === true) {
                setInputError(
                    'email',
                    'El email ya se encuentra registrado.'
                );
                return false; // Email no válido (ya existe)
            }
            
            // Si data.data es false, significa que el email está disponible
            return true; // Email válido (disponible)
        } catch (error) {
            console.error('Error validating email:', error);
            setInputError('email', 'Error al validar el email');
            return false;
        }
    };

    const validateForm = () => {
        const dataFormValidator = Object.entries(data).map(([key, value]) => {
            let rules = [];
            
            // Solo requerir first_name, hacer opcionales last_name y second_last_name
            if (key === 'first_name' || key === 'id_number' || key === 'email' || key === 'password' || key === 'phone') {
                rules.push({ required: 'El dato es requerido' });
            }
            
            // Validaciones específicas por campo
            if (key === 'phone') {
                rules.push({ number: 'El teléfono debe ser numérico' });
            }
            
            if (key === 'email') {
                rules.push({ 
                    email: 'Debe ser un email válido' 
                });
            }

            if (key === 'first_name') {
                rules.push({
                    minLength: 'El nombre debe tener al menos 2 caracteres'
                });
            }

            return {
                value,
                key,
                rules,
            };
        });

        return formValidator(dataFormValidator);
    };

    const store = async () => {
        console.log('Store function called'); // Debug
        setSending(true);
        setLoadingAssistants(true);

        try {
            console.log('Starting validation'); // Debug
            
            // Primero validar formulario básico
            const validator = validateForm();
            if (!validator.isValid) {
                console.log('Form validation failed', validator.errors); // Debug
                validator.errors.forEach((error) => {
                    setInputError(error.key, error.message);
                });
                setSending(false);
                setLoadingAssistants(false);
                return;
            }

            console.log('Basic validation passed'); // Debug

            // Validar email si está presente y es válido
            if (data.email) {
                console.log('Validating email'); // Debug
                const isEmailValid = await emailValidate(data.email);
                if (!isEmailValid) {
                    console.log('Email validation failed'); // Debug
                    setSending(false);
                    setLoadingAssistants(false);
                    return;
                }
            }

            console.log('All validation passed, sending data'); // Debug

            // Si llegamos aquí, todo está válido - proceder con el envío
            // Combinar nombres en un solo campo para el backend
            const dataToSend = {
                ...data,
                name: `${data.first_name} ${data.last_name || ''} ${data.second_last_name || ''}`.trim()
            };
            
            const formData = getFormData(dataToSend);

            const response = await fetch(ServiceAdmin.ASSISTANTS.STORE, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Error en la petición');
            }

            const responseData = await response.json();
            console.log('Server response:', responseData); // Debug

            if (responseData.status === 'success') {
                toastr.success('Asistente registrado correctamente.');
                onSuccessAssistantCreate();
                handleClose();
            } else {
                const errorMessage = responseData.data?.assistant?.message || 'Error al registrar asistente';
                toastr.error(errorMessage);
            }

        } catch (error) {
            console.error('Error creating assistant:', error);
            toastr.error('Error al registrar el asistente');
        } finally {
            console.log('Resetting state'); // Debug
            setSending(false);
            setLoadingAssistants(false);
        }
    };

    const handleClose = () => {
        hideModalAssistantCreate();
        setData(defaultData);
        // Limpiar errores del formulario
        Object.keys(defaultData).forEach(key => {
            setInputError(key, '');
        });
    };

    return (
        <DefaultModal
            title="Nuevo Asistente"
            show={showingModalAssistantCreate}
            handleClose={handleClose}
            centered
            size="lg"
            actionButton={
                sending ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                        disabled
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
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
            <FormAssistant
                data={data}
                setData={setData}
                formId={formId}
                showInputPassword={true}
            />
        </DefaultModal>
    );
};

export default ModalCreateAssistant;
