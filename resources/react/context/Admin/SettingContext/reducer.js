import { SHOW_MODAL_SETTING_EDIT, HIDE_MODAL_SETTING_EDIT } from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_SETTING_EDIT:
            return {
                ...state,
                showingModalSettingEdit: true,
                settingId: action.payload.settingId,
                onSuccessSettingEdit: action.payload.onSuccessSettingEdit,
            };
        case HIDE_MODAL_SETTING_EDIT:
            return {
                ...state,
                showingModalSettingEdit: false,
                settingId: '',
            };

        default:
            return state;
    }
};
