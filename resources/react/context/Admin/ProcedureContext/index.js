import React, { createContext, useReducer } from 'react';

import ProcedureReducer from './reducer';

import {
    SHOW_MODAL_PROCEDURE_CREATE,
    HIDE_MODAL_PROCEDURE_CREATE,
    SHOW_MODAL_PROCEDURE_EDIT,
    HIDE_MODAL_PROCEDURE_EDIT,
} from './types';

export const ProcedureContext = createContext(null);

const ProcedureProvider = (props) => {
    const initialState = {
        procedureId: null,
        showingModalProcedureCreate: false,
        showingModalProcedureEdit: false,
        onSuccessProcedureCreate: null,
        onSuccessProcedureEdit: null,
    };

    const [state, dispatch] = useReducer(ProcedureReducer, initialState);

    const showModalProcedureCreate = (onSuccessProcedureCreate = null) => {
        dispatch({
            type: SHOW_MODAL_PROCEDURE_CREATE,
            payload: {
                onSuccessProcedureCreate: onSuccessProcedureCreate,
            },
        });
    };

    const hideModalProcedureCreate = () => {
        dispatch({
            type: HIDE_MODAL_PROCEDURE_CREATE,
        });
    };

    const showModalProcedureEdit = (
        procedureId,
        onSuccessProcedureEdit = null
    ) => {
        dispatch({
            type: SHOW_MODAL_PROCEDURE_EDIT,
            payload: {
                procedureId: procedureId,
                onSuccessProcedureEdit: onSuccessProcedureEdit,
            },
        });
    };

    const hideModalProcedureEdit = () => {
        dispatch({
            type: HIDE_MODAL_PROCEDURE_EDIT,
        });
    };

    return (
        <ProcedureContext.Provider
            value={{
                procedureId: state.procedureId,
                showingModalProcedureCreate: state.showingModalProcedureCreate,
                showModalProcedureCreate,
                hideModalProcedureCreate,
                showingModalProcedureEdit: state.showingModalProcedureEdit,
                showModalProcedureEdit,
                hideModalProcedureEdit,
                onSuccessProcedureCreate: state.onSuccessProcedureCreate,
                onSuccessProcedureEdit: state.onSuccessProcedureEdit,
            }}
        >
            {props.children}
        </ProcedureContext.Provider>
    );
};
export default ProcedureProvider;
