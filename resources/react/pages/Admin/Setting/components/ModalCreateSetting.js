import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormSetting from './FormSetting';
import { SettingContext } from '../../../../context/Admin/SettingContext';
import {
    ServiceAdmin,
    ServicePavilionBudget,
} from '../../../../services/Service';
import { formValidator, setInputError } from '../../../../helpers/forms';
import useSettings from '../../../../hooks/useSetting';
import moment from 'moment';
import { getFormData } from '../../../../helpers/globalUtils';

const ModalCreateSetting = () => {
    const formId = 'settings-create-';

    const {
        showingModalSettingCreate,
        hideModalSettingCreate,
        onSuccessSettingCreate,
    } = useContext(SettingContext);

    const { setLoadingSettings } = useSettings();

    const defaultData = {
        date: '',
        name: '',
    };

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

        let formData = getFormData(data);

        fetch(ServiceAdmin.HOLIDAY_CALENDAR.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingSettings(true);
                if (data.status == 'success') {
                    toastr.success('Día registrado correctamente.');
                    onSuccessSettingCreate();
                    handleClose();
                } else {
                    toastr.error(data.data.setting.message);
                }
            });

        setLoadingSettings(false);
        setSending(false);
    };

    const handleClose = () => {
        hideModalSettingCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Setting"
            show={showingModalSettingCreate}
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
            <FormSetting
                data={data}
                setData={setData}
                formId={formId}
                showInputPassword={true}
            />
        </DefaultModal>
    );
};

export default ModalCreateSetting;
