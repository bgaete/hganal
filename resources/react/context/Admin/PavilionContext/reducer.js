import {
    SET_LIST,
    SET_SELECTED_CLINIC,
    HIDE_MODAL_PAVILION_CREATE,
    HIDE_MODAL_PAVILION_EDIT,
    SHOW_MODAL_PAVILION_CREATE,
    SHOW_MODAL_PAVILION_EDIT,
} from './types';

const PavilionReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LIST':
            return {
                ...state,
                selectedList: action.payload, // Actualizamos `selectedList`
            };
        case 'SHOW_MODAL_PAVILION_CREATE':
            return {
                ...state,
                showingModalPavilionCreate: true,
                onSuccessPavilionCreate: action.payload.onSuccessPavilionCreate,
            };
        case 'HIDE_MODAL_PAVILION_CREATE':
            return {
                ...state,
                showingModalPavilionCreate: false,
            };
        case 'SHOW_MODAL_PAVILION_EDIT':
            return {
                ...state,
                showingModalPavilionEdit: true,
                pavilionId: action.payload.pavilionId,
                onSuccessPavilionEdit: action.payload.onSuccessPavilionEdit,
            };
        case 'HIDE_MODAL_PAVILION_EDIT':
            return {
                ...state,
                showingModalPavilionEdit: false,
                pavilionId: null,
            };
        default:
            return state;
    }
};

export default PavilionReducer;
