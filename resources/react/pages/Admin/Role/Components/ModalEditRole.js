import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormRole from './FormRole';
import { RoleContext } from '../../../../context/Admin/RoleContext';
import { ServiceRole } from '../../../../services/Service';
import LazyLoading from '../../../../components/LazyLoading';
import useRoles from '../../../../hooks/useRole';

const ModalEditRole = () => {
    const formId = 'roles-edit-';
    const {
        loadingUpdateRoleId,
        updateRoleId,
        role,
        permissionsSelected,
        loadingRoleId,
        setLoadingRoleId,
        getRoleId,
    } = useRoles();

    const defaultData = {
        name: '',
        permissions: [],
    };
    const [data, setData] = useState(defaultData);

    const {
        showingModalRoleEdit,
        hideModalRoleEdit,
        roleId,
        onSuccessRoleEdit,
    } = useContext(RoleContext);

    useEffect(() => {
        if (roleId) {
            edit();
        }
    }, [roleId]);

    const edit = () => {
        getRoleId(roleId);
    };

    const update = () => {
        updateRoleId(data, roleId, onSuccessRoleEdit, handleClose);
    };

    useEffect(() => {
        setData(permissionsSelected);
    }, [permissionsSelected]);

    const handleClose = () => {
        hideModalRoleEdit();
        setData(defaultData);
    };

    const onExited = () => {
        setData(defaultData);
        setLoadingRoleId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${role ? role.name : ''}`}
            show={showingModalRoleEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateRoleId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Actualizar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={update}
                    >
                        <i className=" fa fa-save" /> Actualizar
                    </button>
                )
            }
        >
            {loadingRoleId ? (
                <FormRole data={data} setData={setData} formId={formId} />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditRole;
