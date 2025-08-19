import {
    SHOW_MODAL_PROCEDURE_CREATE,
    HIDE_MODAL_PROCEDURE_CREATE,
    SHOW_MODAL_PROCEDURE_EDIT,
    HIDE_MODAL_PROCEDURE_EDIT,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_PROCEDURE_CREATE:
            return {
                ...state,
                showingModalSupplyCreate: true,
                onSuccessSupplyCreate: action.payload.onSuccessSupplyCreate,
            };

        case HIDE_MODAL_PROCEDURE_CREATE:
            return {
                ...state,
                showingModalSupplyCreate: false,
            };

        case SHOW_MODAL_PROCEDURE_EDIT:
            return {
                ...state,
                showingModalSupplyEdit: true,
                supplyId: action.payload.supplyId,
                onSuccessSupplyEdit: action.payload.onSuccessSupplyEdit,
            };
        case HIDE_MODAL_PROCEDURE_EDIT:
            return {
                ...state,
                showingModalSupplyEdit: false,
                supplyId: '',
            };

        default:
            return state;
    }
};
