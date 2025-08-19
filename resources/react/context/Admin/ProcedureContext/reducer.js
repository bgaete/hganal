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
                showingModalProcedureCreate: true,
                onSuccessProcedureCreate:
                    action.payload.onSuccessProcedureCreate,
            };

        case HIDE_MODAL_PROCEDURE_CREATE:
            return {
                ...state,
                showingModalProcedureCreate: false,
            };

        case SHOW_MODAL_PROCEDURE_EDIT:
            return {
                ...state,
                showingModalProcedureEdit: true,
                procedureId: action.payload.procedureId,
                onSuccessProcedureEdit: action.payload.onSuccessProcedureEdit,
            };
        case HIDE_MODAL_PROCEDURE_EDIT:
            return {
                ...state,
                showingModalProcedureEdit: false,
                procedureId: '',
            };

        default:
            return state;
    }
};
