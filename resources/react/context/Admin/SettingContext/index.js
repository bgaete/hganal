import React, { createContext, useReducer } from 'react';

import SettingReducer from './reducer';

import { SHOW_MODAL_SETTING_EDIT, HIDE_MODAL_SETTING_EDIT } from './types';

export const SettingContext = createContext(null);

const SettingProvider = (props) => {
    const initialState = {
        settingId: null,
        showingModalSettingEdit: false,
        onSuccessSettingEdit: null,
    };

    const [state, dispatch] = useReducer(SettingReducer, initialState);

    const showModalSettingEdit = (settingId, onSuccessSettingEdit = null) => {
        dispatch({
            type: SHOW_MODAL_SETTING_EDIT,
            payload: {
                settingId: settingId,
                onSuccessSettingEdit: onSuccessSettingEdit,
            },
        });
    };

    const hideModalSettingEdit = () => {
        dispatch({
            type: HIDE_MODAL_SETTING_EDIT,
        });
    };

    return (
        <SettingContext.Provider
            value={{
                settingId: state.settingId,
                showingModalSettingCreate: state.showingModalSettingCreate,
                showingModalSettingEdit: state.showingModalSettingEdit,
                showModalSettingEdit,
                hideModalSettingEdit,
                onSuccessSettingEdit: state.onSuccessSettingEdit,
            }}
        >
            {props.children}
        </SettingContext.Provider>
    );
};
export default SettingProvider;
