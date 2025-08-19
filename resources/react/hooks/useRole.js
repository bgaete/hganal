import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import moment from 'moment';
import { getFormData } from '../helpers/globalUtils';

const useRoles = () => {
    const defaultRole = {
        name: '',
        permissions: [],
        groups: [],
    };

    const [loadingRoles, setLoadingRoles] = useState(false);
    const [roles, setRoles] = useState([]);
    const [loadingPermissions, setLoadingPermissions] = useState(false);
    const [groups, setGroups] = useState([]);
    const [permissionsSelected, setPermissionsSelected] = useState(defaultRole);
    const [permissions, setPermissions] = useState([]);

    const [loadingRoleId, setLoadingRoleId] = useState(false);
    const [loadingUpdateRoleId, setLoadingUpdateRoleId] = useState(false);
    const [role, setRole] = useState(defaultRole);

    const getPermissions = async () => {
        setLoadingPermissions(true);
        fetch(ServiceAdmin.ROLE.PERMISSIONS, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setGroups(data.data.groups);
                    setPermissions(data.data.permissions);
                    setLoadingPermissions(false);
                }
            });
    };

    const getRoles = async () => {
        setLoadingRoles(true);
        fetch(ServiceAdmin.ROLE.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setRoles(data.data.roles);
                    setLoadingRoles(false);
                }
            });
    };

    const getRoleId = (roleId) => {
        setLoadingRoleId(true);

        fetch(ServiceAdmin.ROLE.SHOW.replace(':id', roleId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    console.log(data.data);
                    setPermissionsSelected({
                        name: data.data.roles.name,
                        permissions: data.data.roles.permissions,
                        groups: '',
                    });
                    setLoadingRoleId(true);
                }
            });

        setLoadingRoleId(false);
    };

    const updateRoleId = (
        data,
        roleId,
        onSuccessRoleEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateRoleId(true);
        let formData = getFormData(data);

        fetch(ServiceAdmin.ROLE.UPDATE.replace(':id', roleId), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: data.name,
                permissions: data.permissions,
            }),
        })
            .then((response) => response.json())
            .then((_setting) => {
                if (_setting.status === 'success') {
                    toastr.success('Opción Actualizada.');
                    onSuccessRoleEdit();
                    handleClose();
                }
            });

        setLoadingUpdateRoleId(false);
    };

    return {
        roles,
        role,
        groups,
        permissions,
        setPermissions,
        setRole,
        loadingRoleId,
        setLoadingRoleId,
        getRoles,
        getPermissions,
        getRoleId,
        updateRoleId,
        permissionsSelected,
        setLoadingRoles,
        loadingUpdateRoleId,
        loadingRoles,
        loadingPermissions,
    };
};

export default useRoles;
