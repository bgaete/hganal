import {
    HIDE_CHANGE_PASSWORD_MODAL,
    LOGIN,
    LOGOUT,
    RECOVERY_PASSWORD_MODAL_CLOSE,
    RECOVERY_PASSWORD_MODAL_OPEN,
    SHOW_CHANGE_PASSWORD_MODAL,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case LOGIN:
            return {
                ...state,
                auth: action.payload,
                logged: true,
            };
        case LOGOUT:
            return {
                ...state,
                auth: null,
                logged: false,
            };
        case RECOVERY_PASSWORD_MODAL_OPEN:
            return {
                ...state,
                showingRecoveryPasswordModal: true,
            };

        case RECOVERY_PASSWORD_MODAL_CLOSE:
            return {
                ...state,
                showingRecoveryPasswordModal: false,
            };
        case SHOW_CHANGE_PASSWORD_MODAL:
            return {
                ...state,
                showingChangePasswordModal: action.payload.state,
            };
        case HIDE_CHANGE_PASSWORD_MODAL:
            return {
                ...state,
                showingChangePasswordModal: action.payload.state,
            };
        default:
            return state;
    }
};
