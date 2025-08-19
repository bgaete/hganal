import React, { createContext, useReducer } from 'react';

import AdminReducer from './reducer';

import {
    SHOW_MODAL_ADMIN_CREATE,
    HIDE_MODAL_ADMIN_CREATE,
    SHOW_MODAL_ADMIN_EDIT,
    HIDE_MODAL_ADMIN_EDIT,
} from './types';

export const AdminContext = createContext(null);

const AdminProvider = (props) => {
    const initialState = {
        adminId: null,
        showingModalAdminCreate: false,
        showingModalAdminEdit: false,
        onSuccessAdminCreate: null,
        onSuccessAdminEdit: null,
    };

    const [state, dispatch] = useReducer(AdminReducer, initialState);

    const showModalAdminCreate = (onSuccessAdminCreate = null) => {
        dispatch({
            type: SHOW_MODAL_ADMIN_CREATE,
            payload: {
                onSuccessAdminCreate: onSuccessAdminCreate,
            },
        });
    };

    const hideModalAdminCreate = () => {
        dispatch({
            type: HIDE_MODAL_ADMIN_CREATE,
        });
    };

    const showModalAdminEdit = (adminId, onSuccessAdminEdit = null) => {
        dispatch({
            type: SHOW_MODAL_ADMIN_EDIT,
            payload: {
                adminId: adminId,
                onSuccessAdminEdit: onSuccessAdminEdit,
            },
        });
    };

    const hideModalAdminEdit = () => {
        dispatch({
            type: HIDE_MODAL_ADMIN_EDIT,
        });
    };

    return (
        <AdminContext.Provider
            value={{
                adminId: state.adminId,
                showingModalAdminCreate: state.showingModalAdminCreate,
                showModalAdminCreate,
                hideModalAdminCreate,
                showingModalAdminEdit: state.showingModalAdminEdit,
                showModalAdminEdit,
                hideModalAdminEdit,
                onSuccessAdminCreate: state.onSuccessAdminCreate,
                onSuccessAdminEdit: state.onSuccessAdminEdit,
            }}
        >
            {props.children}
        </AdminContext.Provider>
    );
};
export default AdminProvider;
