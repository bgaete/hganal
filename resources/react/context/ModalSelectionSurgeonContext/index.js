import React, { createContext, useContext, useEffect, useReducer } from 'react';

import ModalSelectionSurgeonReducer from './reducer';

import {
    SHOW_MODAL_SURGEON_SELECTION,
    HIDE_MODAL_SURGEON_SELECTION,
} from './types';
import { LOCAL_STORAGE_ENCRYPT } from '../../config';
import { AuthContext } from '../AuthContext';

export const ModalSelectionSurgeonContext = createContext(null);

const ModalSelectionSurgeonProvider = (props) => {
    const initialState = {
        showingModalSurgeonSelection: false,
        onSuccessSurgeonSelection: null,
    };

    const [state, dispatch] = useReducer(
        ModalSelectionSurgeonReducer,
        initialState
    );
    const { auth, updateAuth } = useContext(AuthContext);

    useEffect(() => {
        if (auth && auth.userType === 'assistant') {
            let _auth = JSON.parse(
                localStorage.getItem(LOCAL_STORAGE_ENCRYPT.AUTH)
            );
            if (_auth.surgeonSelected == null) {
                showModalSurgeonSelection();
            }
        }
    }, [auth]);

    const setSurgeonSelected = (surgeon) => {
        let auth = JSON.parse(localStorage.getItem(LOCAL_STORAGE_ENCRYPT.AUTH));
        auth.surgeonSelected = surgeon;

        localStorage.setItem(LOCAL_STORAGE_ENCRYPT.AUTH, JSON.stringify(auth));
        updateAuth(auth);
    };

    const showModalSurgeonSelection = (onSuccessSurgeonSelection = null) => {
        dispatch({
            type: SHOW_MODAL_SURGEON_SELECTION,
            payload: {
                onSuccessSurgeonSelection: onSuccessSurgeonSelection,
            },
        });
    };

    const hideModalSurgeonSelection = () => {
        dispatch({
            type: HIDE_MODAL_SURGEON_SELECTION,
        });
    };

    return (
        <ModalSelectionSurgeonContext.Provider
            value={{
                showingModalSurgeonSelection:
                    state.showingModalSurgeonSelection,
                showModalSurgeonSelection,
                hideModalSurgeonSelection,
                setSurgeonSelected,
                onSuccessSurgeonSelection: state.onSuccessSurgeonSelection,
            }}
        >
            {props.children}
        </ModalSelectionSurgeonContext.Provider>
    );
};
export default ModalSelectionSurgeonProvider;
