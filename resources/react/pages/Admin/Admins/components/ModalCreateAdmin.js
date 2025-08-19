import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormAdmin from './FormAdmin';
import { AdminContext } from '../../../../context/Admin/AdminContext';
import {
    ServiceAdmin,
    ServicePavilionBudget,
} from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import useAdmins from '../../../../hooks/useAdmins';
import { getFormData } from '../../../../helpers/globalUtils';
import useRole from '../../../../hooks/useRole';

const ModalCreateAdmin = () => {
    const formId = 'admins-create-';

    const { roles, getRoles } = useRole();

    const {
        showingModalAdminCreate,
        hideModalAdminCreate,
        onSuccessAdminCreate,
    } = useContext(AdminContext);

    const { setLoadingAdmins } = useAdmins();

    const defaultData = {
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        role: '',
        password: '',
    };

    useEffect(() => {
        getRoles().then();
    }, []);

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    const emailValidate = (email) => {
        fetch(ServicePavilionBudget.VALIDATION_EMAIL.replace(':email', email), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success' && data.data) {
                    setInputError(
                        'email',
                        'El email ya se encuentra registrado.'
                    );
                }
            });
    };

    const store = () => {
        setSending(true);

        let dataFormValidator = [];
        let formData = getFormData(data);

        Object.entries(data).forEach((itemAdmin, key) => {
            dataFormValidator.push({
                value: itemAdmin[1],
                key: itemAdmin[0],
                rules: [],
            });

            if (!data.hasOwnProperty(itemAdmin[0])) {
                return;
            }

            dataFormValidator[key].rules.push({
                required: 'El dato es requerido',
            });
        });

        let validator = formValidator(dataFormValidator);

        if (!validator.isValid) {
            validator.errors.forEach((error) => {
                setInputError(error.key, error.message);
            });
            emailValidate(data.email);
            setSending(false);
            return;
        }

        fetch(ServiceAdmin.ADMINS.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingAdmins(true);
                if (data.status == 'success' && data.data.admin.status) {
                    toastr.success('Administrador registrado correctamente.');
                    onSuccessAdminCreate();
                    handleClose();
                } else {
                    toastr.error(data.data.admin.message);
                }
            });

        setLoadingAdmins(false);
        setSending(false);
    };

    const handleClose = () => {
        hideModalAdminCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Administrador"
            show={showingModalAdminCreate}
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
            <FormAdmin
                data={data}
                setData={setData}
                formId={formId}
                roles={roles}
                showInputPassword={true}
            />
        </DefaultModal>
    );
};

export default ModalCreateAdmin;
