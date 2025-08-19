import React from 'react';
import List from './List';
import ModalCreateSetting from './components/ModalCreateSetting';
import ModalEditSetting from './components/ModalEditSetting';
import SettingProvider from '../../../context/Admin/SettingContext';

const Settings = () => {
    return (
        <SettingProvider>
            <List />
            <ModalCreateSetting />
            <ModalEditSetting />
        </SettingProvider>
    );
};

export default Settings;
