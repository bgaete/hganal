import React, { createContext, useEffect, useReducer } from 'react';
import reducer from './reducer';
import { LOCAL_STORAGE_ENCRYPT } from '../../config';
import {
    HIDE_CHANGE_PASSWORD_MODAL,
    LOGIN,
    LOGOUT,
    RECOVERY_PASSWORD_MODAL_CLOSE,
    RECOVERY_PASSWORD_MODAL_OPEN,
    SHOW_CHANGE_PASSWORD_MODAL,
} from './types';
import useAssistantSurgeon from '../../hooks/useAssistantSurgeon';

// Exportar el contexto
export const AuthContext = createContext(null);

const AuthProvider = (props) => {
    const initialState = {
        auth: null,
        authToke: '',
        showingRecoveryPasswordModal: false,
        logged: false,
        showingChangePasswordModal: false,
    };

    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        loadContext();
    }, []);

    const loadContext = () => {
        const auth = JSON.parse(
            localStorage.getItem(LOCAL_STORAGE_ENCRYPT.AUTH)
        );
        if (auth) {
            dispatch({
                type: LOGIN,
                payload: auth,
            });
        }
    };
    
    const updateAuth = (auth) => {
        if (auth) {
            dispatch({
                type: LOGIN,
                payload: auth,
            });
        }
    };

    const login = (auth) => {
        if (auth) {
            localStorage.setItem(
                LOCAL_STORAGE_ENCRYPT.AUTH,
                JSON.stringify(auth)
            );

            localStorage.setItem(
                LOCAL_STORAGE_ENCRYPT.AUTH_TOKEN,
                String(auth.token)
            )

            dispatch({
                type: LOGIN,
                payload: auth,
            });
        }
    };

    const logout = () => {
        localStorage.removeItem(LOCAL_STORAGE_ENCRYPT.AUTH);
        dispatch({
            type: LOGOUT,
        });
    };

    const showRecoveryPasswordModal = () => {
        dispatch({
            type: RECOVERY_PASSWORD_MODAL_OPEN,
        });
    };

    const hideRecoveryPasswordModal = () => {
        dispatch({
            type: RECOVERY_PASSWORD_MODAL_CLOSE,
        });
    };

    const hideChangePasswordModal = () => {
        dispatch({
            type: HIDE_CHANGE_PASSWORD_MODAL,
            payload: {
                state: false,
            },
        });
    };

    const showChangePasswordModal = () => {
        dispatch({
            type: SHOW_CHANGE_PASSWORD_MODAL,
            payload: {
                state: true,
            },
        });
    };

    return (
        <AuthContext.Provider
            value={{
                auth: state.auth,
                logged: state.logged,
                showingRecoveryPasswordModal:
                    state.showingRecoveryPasswordModal,
                login,
                logout,
                updateAuth,
                showRecoveryPasswordModal,
                hideRecoveryPasswordModal,
                hideChangePasswordModal,
                showChangePasswordModal,
                showingChangePasswordModal: state.showingChangePasswordModal,
            }}
        >
            {props.children}
        </AuthContext.Provider>
    );
};

// Exportar el provider como default
export default AuthProvider;

// También exportar el provider con nombre (por si acaso)
export { AuthProvider };