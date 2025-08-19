import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { RoleContext } from '../../../context/Admin/RoleContext';
import useRoles from '../../../hooks/useRole';
import moment from 'moment';
import SweetAlert from 'sweetalert2';
import { ServiceAdmin } from '../../../services/Service';

const List = () => {
    const { roles, loadingRoles, getRoles } = useRoles();

    const { showModalRoleCreate, showModalRoleEdit } = useContext(RoleContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getRoles().then();
    };

    const destroyRole = (id) => {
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
            if (result.value) {
                fetch(ServiceAdmin.ROLE.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success('Rol eliminado correctamente.');
                            index();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el Rol seleccionado.'
                            );
                            index();
                        }
                    });
            }
        });
    };

    const columns = [
        {
            text: 'Nombre',
            dataField: 'name',
            sort: true,
            classes: '',
            headerClasses: '',
            formatter: (cell, row) => {
                return `${cell}`;
            },
        },
        {
            text: 'Acciones',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return (
                    <div className="row px-3" style={{ width: 'max-content' }}>
                        <div className="col-auto px-1">
                            <span
                                onClick={() => showModalRoleEdit(row.id, index)}
                                className="text-warning icon-pointer mx-2"
                                title="Editar"
                            >
                                <i className="mdi mdi-pencil font-size-18" />
                            </span>
                            <span
                                onClick={() => destroyRole(row.id)}
                                className="text-danger icon-pointer mx-2"
                                title="Eliminar"
                            >
                                <i className="mdi mdi-delete font-size-18" />
                            </span>
                        </div>
                    </div>
                );
            },
        },
    ];

    return (
        <DefaultContainer title="Roles" breadcrumbItem="Gestión de roles" card>
            <DefaultToolBar
                right={
                    <div className="col-auto">
                        <button
                            className="btn btn-primary waves-effect waves-light btn-sm"
                            onClick={() => showModalRoleCreate(index)}
                        >
                            <i className="fa fa-plus" /> Nuevo
                        </button>
                    </div>
                }
            />

            <DefaultTable
                columns={columns}
                objects={roles}
                tableLoaded={!loadingRoles}
                pagination={false}
                order={false}
            />
        </DefaultContainer>
    );
};

export default List;
