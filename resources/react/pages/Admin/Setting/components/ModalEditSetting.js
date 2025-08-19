import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormSetting from './FormSetting';
import { SettingContext } from '../../../../context/Admin/SettingContext';
import { ServiceSetting } from '../../../../services/Service';
import LazyLoading from '../../../../components/LazyLoading';
import useSettings from '../../../../hooks/useSetting';

const ModalEditSetting = () => {
    const formId = 'settings-edit-';
    const {
        loadingUpdateSettingId,
        updateSettingId,
        setting,
        setSetting,
        loadingSettingId,
        setLoadingSettingId,
        getSettingId,
    } = useSettings();

    const defaultSetting = {
        date: '',
        name: '',
    };

    const {
        showingModalSettingEdit,
        hideModalSettingEdit,
        settingId,
        onSuccessSettingEdit,
    } = useContext(SettingContext);

    useEffect(() => {
        if (settingId) {
            edit();
        }
    }, [settingId]);

    const edit = () => {
        getSettingId(settingId);
    };

    const update = () => {
        updateSettingId(setting, settingId, onSuccessSettingEdit, handleClose);
    };

    const handleClose = () => {
        hideModalSettingEdit();
        setSetting(defaultSetting);
    };

    const onExited = () => {
        setSetting(defaultSetting);
        setLoadingSettingId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${setting ? setting.first_name : ''}`}
            show={showingModalSettingEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateSettingId ? (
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
            {loadingSettingId ? (
                <FormSetting
                    data={setting}
                    setData={setSetting}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditSetting;
