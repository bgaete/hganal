import React, { createContext, useReducer } from 'react';

import AssistantReducer from './reducer';

import {
    SHOW_MODAL_ASSISTANT_CREATE,
    HIDE_MODAL_ASSISTANT_CREATE,
    SHOW_MODAL_ASSISTANT_EDIT,
    HIDE_MODAL_ASSISTANT_EDIT,
    SHOW_MODAL_ADD_SURGEON,
    HIDE_MODAL_ADD_SURGEON,
} from './types';

export const AssistantContext = createContext(null);

const AssistantProvider = (props) => {
    const initialState = {
        assistantId: null,
        assistantName: null,
        showingModalAssistantCreate: false,
        showingModalAssistantEdit: false,
        showingModalAddSurgeon: false,
        onSuccessAssistantCreate: null,
        onSuccessAssistantEdit: null,
        onSuccessAddSurgeon: null,
    };

    const [state, dispatch] = useReducer(AssistantReducer, initialState);

    const showModalAssistantCreate = (onSuccessAssistantCreate = null) => {
        dispatch({
            type: SHOW_MODAL_ASSISTANT_CREATE,
            payload: {
                onSuccessAssistantCreate: onSuccessAssistantCreate,
            },
        });
    };

    const hideModalAssistantCreate = () => {
        dispatch({
            type: HIDE_MODAL_ASSISTANT_CREATE,
        });
    };
    const showModalAddSurgeon = (assistantId, onSuccessAddSurgeon = null) => {
        dispatch({
            type: SHOW_MODAL_ADD_SURGEON,
            payload: {
                assistantId: assistantId,
                onSuccessAddSurgeon: onSuccessAddSurgeon,
            },
        });
    };

    const hideModalAddSurgeon = () => {
        dispatch({
            type: HIDE_MODAL_ADD_SURGEON,
        });
    };

    const showModalAssistantEdit = (
        assistantId,
        onSuccessAssistantEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_ASSISTANT_EDIT,
            payload: {
                assistantId: assistantId,
                onSuccessAssistantEdit: onSuccessAssistantEdit,
            },
        });
    };

    const hideModalAssistantEdit = () => {
        dispatch({
            type: HIDE_MODAL_ASSISTANT_EDIT,
        });
    };

    return (
        <AssistantContext.Provider
            value={{
                assistantId: state.assistantId,
                showingModalAssistantCreate: state.showingModalAssistantCreate,
                showModalAssistantCreate,
                hideModalAssistantCreate,
                showingModalAddSurgeon: state.showingModalAddSurgeon,
                showModalAddSurgeon,
                hideModalAddSurgeon,
                showingModalAssistantEdit: state.showingModalAssistantEdit,
                showModalAssistantEdit,
                hideModalAssistantEdit,
                onSuccessAssistantCreate: state.onSuccessAssistantCreate,
                onSuccessAssistantEdit: state.onSuccessAssistantEdit,
                onSuccessAddSurgeon: state.onSuccessAddSurgeon,
            }}
        >
            {props.children}
        </AssistantContext.Provider>
    );
};
export default AssistantProvider;
