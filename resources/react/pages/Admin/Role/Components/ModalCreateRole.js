import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormRole from './FormRole';
import { RoleContext } from '../../../../context/Admin/RoleContext';
import useRoles from '../../../../hooks/useRole';
import { ServiceAdmin } from '../../../../services/Service';

const ModalCreateRole = () => {
    const formId = 'roles-create-';

    const { showingModalRoleCreate, hideModalRoleCreate, onSuccessRoleCreate } =
        useContext(RoleContext);

    const { setLoadingRoles } = useRoles();

    const defaultData = {
        name: '',
        permissions: [],
    };

    const [data, setData] = useState(defaultData);

    const [sending, setSending] = useState(false);

    const store = () => {
        setSending(true);
        fetch(ServiceAdmin.ROLE.STORE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: data.name,
                permissions: data.permissions,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setLoadingRoles(true);
                if (data.status == 'success') {
                    toastr.success('Rol registrado correctamente.');
                    onSuccessRoleCreate();
                    handleClose();
                } else {
                    toastr.error(data.message);
                }
            });

        setLoadingRoles(false);
        setSending(false);
    };

    const handleClose = () => {
        hideModalRoleCreate();
        setData(defaultData);
    };

    const onExited = () => {
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Rol"
            show={showingModalRoleCreate}
            handleClose={handleClose}
            onExited={onExited}
            centered
            contentClassName="modal-lg"
            size={'lg'}
            scrollable={true}
            actionButton={
                sending ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <div>
                <FormRole
                    data={data}
                    setData={setData}
                    formId={formId}
                    showInputPassword={true}
                />
            </div>
        </DefaultModal>
    );
};

export default ModalCreateRole;
