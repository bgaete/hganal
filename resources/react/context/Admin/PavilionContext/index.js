import React, { createContext, useReducer } from 'react';
import PavilionReducer from './reducer';
import {
    SET_LIST_AND_CLINIC,
    HIDE_MODAL_PAVILION_CREATE,
    HIDE_MODAL_PAVILION_EDIT,
    SHOW_MODAL_PAVILION_CREATE,
    SHOW_MODAL_PAVILION_EDIT,
} from './types';

export const PavilionContext = createContext(null);

const getInitialSelectedList = () => {
    return typeof window !== 'undefined' && window.location.pathname === '/'
        ? 'LIST_PAVILION_WEEK'
        : 'LIST_PAVILION_MONTH';
};

const optimizedReducer = (state, action) => {
    switch (action.type) {
        case SET_LIST_AND_CLINIC:
            return {
                ...state,
                clinic: action.payload.clinic,
                selectedList: action.payload.selectedList,
            };
        case SHOW_MODAL_PAVILION_CREATE:
            return {
                ...state,
                showingModalPavilionCreate: true,
                onSuccessPavilionCreate: action.payload.onSuccessPavilionCreate,
            };
        case HIDE_MODAL_PAVILION_CREATE:
            return {
                ...state,
                showingModalPavilionCreate: false,
            };
        case SHOW_MODAL_PAVILION_EDIT:
            return {
                ...state,
                showingModalPavilionEdit: true,
                pavilionId: action.payload.pavilionId,
                onSuccessPavilionEdit: action.payload.onSuccessPavilionEdit,
            };
        case HIDE_MODAL_PAVILION_EDIT:
            return {
                ...state,
                showingModalPavilionEdit: false,
            };
        default:
            return state;
    }
};

const PavilionProvider = (props) => {
    const initialState = {
        pavilionId: null,
        selectedList: getInitialSelectedList(),
        showingModalPavilionCreate: false,
        showingModalPavilionEdit: false,
        onSuccessPavilionEdit: null,
        onSuccessPavilionCreate: null,
        clinic: 1,
    };

    const [state, dispatch] = useReducer(optimizedReducer, initialState);

    const showModal = (type, payload = {}) => {
        dispatch({ type, payload });
    };

    const hideModal = (type) => {
        dispatch({ type });
    };

    const setClinicAndList = (clinic, list) => {
        dispatch({
            type: SET_LIST_AND_CLINIC,
            payload: {
                clinic,
                selectedList: list,
            },
        });
    };

    // Helper hooks for splitting provider values
    const useModalControls = () => ({
        showModalPavilionCreate: (onSuccessPavilionCreate = null) =>
            showModal(SHOW_MODAL_PAVILION_CREATE, { onSuccessPavilionCreate }),
        hideModalPavilionCreate: () => hideModal(HIDE_MODAL_PAVILION_CREATE),
        showModalPavilionEdit: (pavilionId, onSuccessPavilionEdit = null) =>
            showModal(SHOW_MODAL_PAVILION_EDIT, { pavilionId, onSuccessPavilionEdit }),
        hideModalPavilionEdit: () => hideModal(HIDE_MODAL_PAVILION_EDIT),
    });

    const usePavilionState = () => ({
        pavilionId: state.pavilionId,
        selectedList: state.selectedList,
        showingModalPavilionCreate: state.showingModalPavilionCreate,
        showingModalPavilionEdit: state.showingModalPavilionEdit,
        onSuccessPavilionEdit: state.onSuccessPavilionEdit,
        onSuccessPavilionCreate: state.onSuccessPavilionCreate,
        clinic: state.clinic,
    });

    const useActions = () => ({
        setClinicAndList,
    });

    return (
        <PavilionContext.Provider
            value={{
                ...usePavilionState(),
                ...useModalControls(),
                ...useActions(),
            }}
        >
            {props.children}
        </PavilionContext.Provider>
    );
};

export default PavilionProvider;
