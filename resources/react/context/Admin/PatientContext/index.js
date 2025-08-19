import React, { createContext, useReducer } from 'react';

import PatientReducer from './reducer';

import {
    SHOW_MODAL_PATIENT_CREATE,
    HIDE_MODAL_PATIENT_CREATE,
    SHOW_MODAL_PATIENT_EDIT,
    HIDE_MODAL_PATIENT_EDIT,
} from './types';

export const PatientContext = createContext(null);

const PatientProvider = (props) => {
    const initialState = {
        PatientId: null,
        showingModalPatientCreate: false,
        showingModalPatientEdit: false,
        onSuccessPatientCreate: null,
        onSuccessPatientEdit: null,
    };

    const [state, dispatch] = useReducer(PatientReducer, initialState);

    const showModalPatientCreate = (onSuccessPatientCreate = null) => {
        dispatch({
            type: SHOW_MODAL_PATIENT_CREATE,
            payload: {
                onSuccessPatientCreate: onSuccessPatientCreate,
            },
        });
    };

    const hideModalPatientCreate = () => {
        dispatch({
            type: HIDE_MODAL_PATIENT_CREATE,
        });
    };

    const showModalPatientEdit = (patientId, onSuccessPatientEdit = null) => {
        dispatch({
            type: SHOW_MODAL_PATIENT_EDIT,
            payload: {
                patientId: patientId,
                onSuccessPatientEdit: onSuccessPatientEdit,
            },
        });
    };

    const hideModalPatientEdit = () => {
        dispatch({
            type: HIDE_MODAL_PATIENT_EDIT,
        });
    };

    return (
        <PatientContext.Provider
            value={{
                patientId: state.patientId,

                showingModalPatientCreate: state.showingModalPatientCreate,
                showModalPatientCreate,
                hideModalPatientCreate,

                showingModalPatientEdit: state.showingModalPatientEdit,
                showModalPatientEdit,
                hideModalPatientEdit,
                onSuccessPatientCreate: state.onSuccessPatientCreate,
                onSuccessPatientEdit: state.onSuccessPatientEdit,
            }}
        >
            {props.children}
        </PatientContext.Provider>
    );
};
export default PatientProvider;
