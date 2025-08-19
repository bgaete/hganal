import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormAdmin from './FormAdmin';
import { AdminContext } from '../../../../context/Admin/AdminContext';
import { ServiceAdmin } from '../../../../services/Service';
import LazyLoading from '../../../../components/LazyLoading';
import useAdmins from '../../../../hooks/useAdmins';
import useRole from '../../../../hooks/useRole';

const ModalEditAdmin = () => {
    const formId = 'admins-edit-';
    const {
        loadingUpdateAdminId,
        updateAdminId,
        admin,
        setAdmin,
        loadingAdminId,
        setLoadingAdminId,
        getAdminId,
    } = useAdmins();

    const { roles, getRoles } = useRole();

    const defaultAdmin = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        role: '',
        phone_code: '+56',
        phone: '',
    };

    const {
        showingModalAdminEdit,
        hideModalAdminEdit,
        adminId,
        onSuccessAdminEdit,
    } = useContext(AdminContext);

    useEffect(() => {
        if (adminId) {
            edit();
        }
    }, [adminId]);

    const edit = () => {
        getRoles().then();
        getAdminId(adminId);
    };

    const update = () => {
        updateAdminId(admin, adminId, onSuccessAdminEdit, handleClose);
    };

    const handleClose = () => {
        hideModalAdminEdit();
        setAdmin(defaultAdmin);
    };

    const onExited = () => {
        setAdmin(defaultAdmin);
        setLoadingAdminId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${admin ? admin.first_name : ''}`}
            show={showingModalAdminEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateAdminId ? (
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
            {loadingAdminId ? (
                <FormAdmin
                    data={admin}
                    setData={setAdmin}
                    roles={roles}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditAdmin;
