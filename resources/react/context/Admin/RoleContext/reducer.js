import {
    SHOW_MODAL_ROLE_EDIT,
    HIDE_MODAL_ROLE_EDIT,
    SHOW_MODAL_ROLE_CREATE,
    HIDE_MODAL_ROLE_CREATE,
    SET_PERMISSIONS,
    SET_GROUPS,
    SET_SELECTED_PERMISSIONS,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_ROLE_CREATE:
            return {
                ...state,
                showingModalRoleCreate: true,
                onSuccessRoleCreate: action.payload.onSuccessRoleCreate,
            };

        case HIDE_MODAL_ROLE_CREATE:
            return {
                ...state,
                showingModalRoleCreate: false,
            };

        case SHOW_MODAL_ROLE_EDIT:
            return {
                ...state,
                showingModalRoleEdit: true,
                roleId: action.payload.roleId,
                onSuccessRoleEdit: action.payload.onSuccessRoleEdit,
            };
        case HIDE_MODAL_ROLE_EDIT:
            return {
                ...state,
                showingModalRoleEdit: false,
                roleId: '',
            };

        case SET_PERMISSIONS:
            return {
                ...state,
                permissions: action.payload,
            };

        case SET_GROUPS:
            return {
                ...state,
                groups: action.payload,
            };
        case SET_SELECTED_PERMISSIONS:
            return {
                ...state,
                selectedPermissions: action.payload,
            };
        default:
            return state;
    }
};
