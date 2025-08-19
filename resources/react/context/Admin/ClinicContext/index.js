import React, { createContext, useReducer } from 'react';
import ClinicReducer from './reducer';
import {
    SET_LIST,
    HIDE_MODAL_CLINIC_CREATE,
    HIDE_MODAL_CLINIC_EDIT,
    SHOW_MODAL_CLINIC_CREATE,
    SHOW_MODAL_CLINIC_EDIT,
} from './types';

// Creación del contexto
export const ClinicContext = createContext(null);

// Componente proveedor del contexto
const ClinicProvider = ({ children }) => {
    // Estado inicial
    const initialState = {
        clinicId: null,
        showingModalClinicCreate: false,
        showingModalClinicEdit: false,
        onSuccessClinicEdit: null,
        onSuccessClinicCreate: null,
        clinics: [], // Lista de clínicas opcional
    };

    // Inicialización del reducer
    const [state, dispatch] = useReducer(ClinicReducer, initialState);

    // Función para establecer una lista de clínicas
    const setList = (list) => {
        dispatch({
            type: SET_LIST,
            payload: list,
        });
    };

    // Mostrar modal para crear clínica
    const showModalClinicCreate = (onSuccessClinicCreate = () => {}) => {
        dispatch({
            type: SHOW_MODAL_CLINIC_CREATE,
            payload: { onSuccessClinicCreate },
        });
    };

    // Ocultar modal para crear clínica
    const hideModalClinicCreate = () => {
        dispatch({ type: HIDE_MODAL_CLINIC_CREATE });
    };

    // Mostrar modal para editar clínica
    const showModalClinicEdit = (clinicId, onSuccessClinicEdit = () => {}) => {
        dispatch({
            type: SHOW_MODAL_CLINIC_EDIT,
            payload: { clinicId, onSuccessClinicEdit },
        });
    };

    // Ocultar modal para editar clínica
    const hideModalClinicEdit = () => {
        dispatch({ type: HIDE_MODAL_CLINIC_EDIT });
    };

    return (
        <ClinicContext.Provider
            value={{
                // Estado global
                ...state,
                // Acciones disponibles
                setList,
                showModalClinicCreate,
                hideModalClinicCreate,
                showModalClinicEdit,
                hideModalClinicEdit,
            }}
        >
            {children}
        </ClinicContext.Provider>
    );
};

export default ClinicProvider;
