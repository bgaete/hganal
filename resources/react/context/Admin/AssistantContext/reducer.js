import {
    SHOW_MODAL_ASSISTANT_CREATE,
    HIDE_MODAL_ASSISTANT_CREATE,
    SHOW_MODAL_ASSISTANT_EDIT,
    HIDE_MODAL_ASSISTANT_EDIT,
    SHOW_MODAL_ADD_SURGEON,
    HIDE_MODAL_ADD_SURGEON,
} from './types';

export default (state, action) => {
    switch (action.type) {
        case SHOW_MODAL_ASSISTANT_CREATE:
            return {
                ...state,
                showingModalAssistantCreate: true,
                onSuccessAssistantCreate:
                    action.payload.onSuccessAssistantCreate,
            };

        case HIDE_MODAL_ASSISTANT_CREATE:
            return {
                ...state,
                showingModalAssistantCreate: false,
            };

        case SHOW_MODAL_ASSISTANT_EDIT:
            return {
                ...state,
                showingModalAssistantEdit: true,
                assistantId: action.payload.assistantId,
                onSuccessAssistantEdit: action.payload.onSuccessAssistantEdit,
            };
        case HIDE_MODAL_ASSISTANT_EDIT:
            return {
                ...state,
                showingModalAssistantEdit: false,
                assistantId: '',
            };

        case SHOW_MODAL_ADD_SURGEON:
            return {
                ...state,
                showingModalAddSurgeon: true,
                assistantId: action.payload.assistantId,
                onSuccessAddSurgeon: action.payload.onSuccessAddSurgeon,
            };

        case HIDE_MODAL_ADD_SURGEON:
            return {
                ...state,
                showingModalAddSurgeon: false,
                assistantId: '',
            };

        default:
            return state;
    }
};
