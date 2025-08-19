import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import moment from 'moment';
import { getFormData } from '../helpers/globalUtils';
const useSettings = () => {
    const defaultSetting = {
        value: '',
        description: '',
    };

    const [loadingSettings, setLoadingSettings] = useState(false);
    const [settings, setSettings] = useState([]);
    const [loadingSettingId, setLoadingSettingId] = useState(false);
    const [loadingUpdateSettingId, setLoadingUpdateSettingId] = useState(false);
    const [setting, setSetting] = useState(defaultSetting);

    const getSettings = async () => {
        setLoadingSettings(true);
        fetch(ServiceAdmin.SETTING.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSettings(data.data.settings);
                    setLoadingSettings(false);
                }
            });
    };

    const getSettingId = (settingId) => {
        setLoadingSettingId(true);

        fetch(ServiceAdmin.SETTING.SHOW.replace(':id', settingId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSetting(data.data.setting);
                    setLoadingSettingId(true);
                }
            });

        setLoadingSettingId(false);
    };

    const updateSettingId = (
        settingUpdate,
        settingId,
        onSuccessSettingEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateSettingId(true);

        let formData = getFormData(settingUpdate);

        fetch(ServiceAdmin.SETTING.UPDATE.replace(':id', settingId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_setting) => {
                if (_setting.status === 'success') {
                    toastr.success('Opción Actualizada.');
                    onSuccessSettingEdit();
                    handleClose();
                }
            });

        setLoadingUpdateSettingId(false);
    };

    return {
        settings,
        setting,
        setSetting,
        loadingSettingId,
        setLoadingSettingId,
        getSettings,
        getSettingId,
        updateSettingId,
        setLoadingSettings,
        loadingUpdateSettingId,
        loadingSettings,
    };
};

export default useSettings;
