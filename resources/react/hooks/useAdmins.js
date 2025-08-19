import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import moment from 'moment';
import { getFormData } from '../helpers/globalUtils';
const useAdmins = () => {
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

    const [loadingAdmins, setLoadingAdmins] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [loadingAdminId, setLoadingAdminId] = useState(false);
    const [loadingUpdateAdminId, setLoadingUpdateAdminId] = useState(false);
    const [admin, setAdmin] = useState(defaultAdmin);

    const getAdmins = async () => {
        setLoadingAdmins(true);
        fetch(ServiceAdmin.ADMINS.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAdmins(data.data.admins);
                    setLoadingAdmins(false);
                }
            });
    };

    const getAdminId = (adminId) => {
        setLoadingAdminId(true);

        fetch(ServiceAdmin.ADMINS.SHOW.replace(':id', adminId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAdmin(data.data.admin);
                    setLoadingAdminId(true);
                }
            });

        setLoadingAdminId(false);
    };

    const destroyAdmin = (id, name = 'este registro') => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                'Si eliminas <b>' +
                name +
                '</b>, la información será irrecuperable.',
            icon: 'warning',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            setLoadingAdmins(true);
            if (result.value) {
                fetch(ServiceAdmin.ADMINS.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Administrador eliminado correctamente.'
                            );
                            getAdmins().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el administrador.'
                            );
                            getAdmins().then();
                        }
                    });
            }
        });
        setLoadingAdmins(false);
    };

    const updateAdminId = (
        adminUpdate,
        adminId,
        onSuccessAdminEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateAdminId(true);

        let formData = getFormData(adminUpdate);

        fetch(ServiceAdmin.ADMINS.UPDATE.replace(':id', adminId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_admin) => {
                if (_admin.status === 'success') {
                    toastr.success('Administrador Actualizado.');
                    onSuccessAdminEdit();
                    handleClose();
                }
            });

        setLoadingUpdateAdminId(false);
    };

    return {
        admins,
        admin,
        setAdmin,
        loadingAdminId,
        setLoadingAdminId,
        getAdmins,
        getAdminId,
        destroyAdmin,
        updateAdminId,
        setLoadingAdmins,
        loadingUpdateAdminId,
        loadingAdmins,
    };
};

export default useAdmins;
