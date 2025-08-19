import React, { createContext, useReducer } from 'react';

import SupplyReducer from './reducer';

import {
    SHOW_MODAL_PROCEDURE_CREATE,
    HIDE_MODAL_PROCEDURE_CREATE,
    SHOW_MODAL_PROCEDURE_EDIT,
    HIDE_MODAL_PROCEDURE_EDIT,
} from './types';

export const SupplyContext = createContext(null);

const SupplyProvider = (props) => {
    const initialState = {
        supplyId: null,
        showingModalSupplyCreate: false,
        showingModalSupplyEdit: false,
        onSuccessSupplyCreate: null,
        onSuccessSupplyEdit: null,
    };

    const [state, dispatch] = useReducer(SupplyReducer, initialState);

    const showModalSupplyCreate = (onSuccessSupplyCreate = null) => {
        dispatch({
            type: SHOW_MODAL_PROCEDURE_CREATE,
            payload: {
                onSuccessSupplyCreate: onSuccessSupplyCreate,
            },
        });
    };

    const hideModalSupplyCreate = () => {
        dispatch({
            type: HIDE_MODAL_PROCEDURE_CREATE,
        });
    };

    const showModalSupplyEdit = (supplyId, onSuccessSupplyEdit = null) => {
        dispatch({
            type: SHOW_MODAL_PROCEDURE_EDIT,
            payload: {
                supplyId: supplyId,
                onSuccessSupplyEdit: onSuccessSupplyEdit,
            },
        });
    };

    const hideModalSupplyEdit = () => {
        dispatch({
            type: HIDE_MODAL_PROCEDURE_EDIT,
        });
    };

    return (
        <SupplyContext.Provider
            value={{
                supplyId: state.supplyId,
                showingModalSupplyCreate: state.showingModalSupplyCreate,
                showModalSupplyCreate,
                hideModalSupplyCreate,
                showingModalSupplyEdit: state.showingModalSupplyEdit,
                showModalSupplyEdit,
                hideModalSupplyEdit,
                onSuccessSupplyCreate: state.onSuccessSupplyCreate,
                onSuccessSupplyEdit: state.onSuccessSupplyEdit,
            }}
        >
            {props.children}
        </SupplyContext.Provider>
    );
};
export default SupplyProvider;
