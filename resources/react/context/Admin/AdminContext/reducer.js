import {
    SHOW_MODAL_ADMIN_CREATE,
    HIDE_MODAL_ADMIN_CREATE,
    SHOW_MODAL_ADMIN_EDIT,
    HIDE_MODAL_ADMIN_EDIT,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_ADMIN_CREATE:
            return {
                ...state,
                showingModalAdminCreate: true,
                onSuccessAdminCreate: action.payload.onSuccessAdminCreate,
            };

        case HIDE_MODAL_ADMIN_CREATE:
            return {
                ...state,
                showingModalAdminCreate: false,
            };

        case SHOW_MODAL_ADMIN_EDIT:
            return {
                ...state,
                showingModalAdminEdit: true,
                adminId: action.payload.adminId,
                onSuccessAdminEdit: action.payload.onSuccessAdminEdit,
            };
        case HIDE_MODAL_ADMIN_EDIT:
            return {
                ...state,
                showingModalAdminEdit: false,
                adminId: '',
            };

        default:
            return state;
    }
};
