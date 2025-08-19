import React, { createContext, useEffect, useReducer } from 'react';

import RoleReducer from './reducer';

import {
    SHOW_MODAL_ROLE_EDIT,
    HIDE_MODAL_ROLE_EDIT,
    SHOW_MODAL_ROLE_CREATE,
    HIDE_MODAL_ROLE_CREATE,
    SET_PERMISSIONS,
    SET_GROUPS,
    SET_SELECTED_PERMISSIONS,
} from './types';
import useRoles from '../../../hooks/useRole';
export const RoleContext = createContext(null);

const RoleProvider = (props) => {
    const { permissions, groups, getPermissions } = useRoles();

    const initialState = {
        roleId: null,
        permissions: [],
        groups: [],
        selectedPermissions: [],
        showingModalRoleCreate: false,
        showingModalRoleEdit: false,
        onSuccessRoleCreate: null,
        onSuccessRoleEdit: null,
    };

    const [state, dispatch] = useReducer(RoleReducer, initialState);

    useEffect(() => {
        if (permissions.length === 0) {
            getPermissions().then();
        }
    }, [state.permissions]);

    useEffect(() => {
        setPermissions(permissions);
    }, [permissions]);

    const setPermissions = (permissions) => {
        dispatch({
            type: SET_PERMISSIONS,
            payload: permissions,
        });
    };

    useEffect(() => {
        setGroups(groups);
    }, [groups]);

    const setGroups = (groups) => {
        dispatch({
            type: SET_GROUPS,
            payload: groups,
        });
    };

    const showModalRoleCreate = (onSuccessRoleCreate = null) => {
        dispatch({
            type: SHOW_MODAL_ROLE_CREATE,
            payload: {
                onSuccessRoleCreate: onSuccessRoleCreate,
            },
        });
    };

    const hideModalRoleCreate = () => {
        dispatch({
            type: HIDE_MODAL_ROLE_CREATE,
        });
    };

    const isSelectedPermission = (id) => {
        return !!state.selectedPermissions.find((s) => s.id === id);
    };

    const setSelectedPermissions = async (id) => {
        let selections = state.permissionsSelected;
        const permission = state.permissions.find((s) => s.id === id);

        if (isSelectedPermission(permission.id)) {
            const filtered = state.selectedPermissions.filter(
                (s) => s.id !== id
            );
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            let newList = [...state.selectedPermissions, permission];
            selections = [...newList.sort((a, b) => a.id - b.id)];
        }
        dispatch({
            type: SET_SELECTED_PERMISSIONS,
            payload: selections,
        });
    };

    const showModalRoleEdit = (roleId, onSuccessRoleEdit = null) => {
        dispatch({
            type: SHOW_MODAL_ROLE_EDIT,
            payload: {
                roleId: roleId,
                onSuccessRoleEdit: onSuccessRoleEdit,
            },
        });
    };

    const hideModalRoleEdit = () => {
        dispatch({
            type: HIDE_MODAL_ROLE_EDIT,
        });
    };

    return (
        <RoleContext.Provider
            value={{
                roleId: state.roleId,
                groups: state.groups,
                permissions: state.permissions,
                setPermissions,
                isSelectedPermission,
                setSelectedPermissions,
                selectedPermissions: state.selectedPermissions,
                showingModalRoleCreate: state.showingModalRoleCreate,
                showingModalRoleEdit: state.showingModalRoleEdit,
                showModalRoleEdit,
                hideModalRoleEdit,
                showModalRoleCreate,
                hideModalRoleCreate,
                onSuccessRoleEdit: state.onSuccessRoleEdit,
                onSuccessRoleCreate: state.onSuccessRoleCreate,
            }}
        >
            {props.children}
        </RoleContext.Provider>
    );
};
export default RoleProvider;
