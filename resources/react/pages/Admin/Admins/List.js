import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { ServiceAdmin } from '../../../services/Service';
import { AdminContext } from '../../../context/Admin/AdminContext';
import SweetAlert from 'sweetalert2';
import useAdmins from '../../../hooks/useAdmins';
import { Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';

const List = () => {
    const { admins, loadingAdmins, getAdmins, destroyAdmin } = useAdmins();

    const { showModalAdminCreate, showModalAdminEdit } =
        useContext(AdminContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getAdmins().then();
    };

    // Función para generar avatar con iniciales
    const generateAvatar = (firstName, lastName) => {
        const initials = `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
        const colors = [
            'bg-primary', 'bg-success', 'bg-info', 'bg-warning', 
            'bg-danger', 'bg-secondary', 'bg-dark', 'bg-purple', 'bg-teal'
        ];
        const colorIndex = (firstName?.charCodeAt(0) || 0) % colors.length;
        
        return (
            <div className={`avatar-sm rounded-circle d-inline-flex align-items-center justify-content-center ${colors[colorIndex]} text-white fw-bold me-2`}
                 style={{ width: '40px', height: '40px', fontSize: '14px' }}>
                {initials}
            </div>
        );
    };

    // Función para formatear roles con badges coloridos
    const formatRole = (role) => {
        const roles = {
            'Super Admin': { text: 'Super Admin', class: 'bg-danger', icon: 'crown' },
            'Admin': { text: 'Administrador', class: 'bg-primary', icon: 'shield-account' },
            'Manager': { text: 'Gerente', class: 'bg-success', icon: 'briefcase' },
            'Supervisor': { text: 'Supervisor', class: 'bg-warning', icon: 'eye' },
            'Operator': { text: 'Operador', class: 'bg-info', icon: 'account' },
            'Guest': { text: 'Invitado', class: 'bg-secondary', icon: 'account-guest' }
        };
        
        const roleInfo = roles[role] || { text: role, class: 'bg-secondary', icon: 'account' };
        
        return (
            <span className={`badge ${roleInfo.class} font-size-11 px-3 py-2 d-flex align-items-center gap-1`}
                  style={{ minWidth: '100px', justifyContent: 'center' }}>
                <i className={`mdi mdi-${roleInfo.icon}`}></i>
                {roleInfo.text}
            </span>
        );
    };



    const columns = [
        {
            text: '#',
            dataField: 'id',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '60px' },
            formatter: (cell) => (
                <span className="badge bg-light text-dark border font-size-11 px-2 py-1">
                    #{cell}
                </span>
            ),
        },
        {
            text: 'Administrador',
            dataField: 'first_name',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '280px' },
            formatter: (cell, row) => (
                <div className="d-flex align-items-center">
                    {generateAvatar(row.first_name, row.last_name)}
                    <div className="flex-grow-1">
                        <h6 className="mb-1 font-size-14 text-dark">
                            {`${row.first_name || ''} ${row.last_name || ''} ${row.second_last_name || ''}`.trim()}
                        </h6>
                        <div className="d-flex align-items-center">
                            <i className="mdi mdi-email-outline text-primary me-2"></i>
                            <span className="font-size-12 text-muted">
                                {row.email}
                            </span>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            text: 'Rol',
            dataField: 'role',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '150px' },
            formatter: (cell, row) => (
                <div className="d-flex justify-content-center">
                    {formatRole(cell)}
                </div>
            ),
        },

        {
            text: 'Acciones',
            dataField: 'actions',
            sort: false,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '120px' },
            formatter: (cell, row) => (
                <div className="d-flex justify-content-center gap-1">
                    <button
                        onClick={() => showModalAdminEdit(row.id, index)}
                        className="btn btn-outline-warning btn-sm rounded-circle p-0"
                        style={{ width: '32px', height: '32px' }}
                        title="Editar Administrador"
                    >
                        <i className="mdi mdi-pencil font-size-14"></i>
                    </button>
                    
                    {/* Botón de eliminar comentado */}
                    {/*
                    <button
                        onClick={() => destroyAdmin(row.id, row.first_name)}
                        className="btn btn-outline-danger btn-sm rounded-circle p-0"
                        style={{ width: '32px', height: '32px' }}
                        title="Eliminar"
                    >
                        <i className="mdi mdi-delete font-size-14"></i>
                    </button>
                    */}
                </div>
            ),
        },
    ];

    // Estadísticas de administradores
    const stats = {
        total: admins?.length || 0,
        superAdmins: admins?.filter(a => a.role === 'Super Admin')?.length || 0,
        admins: admins?.filter(a => a.role === 'Admin')?.length || 0,
        others: admins?.filter(a => !['Super Admin', 'Admin'].includes(a.role))?.length || 0,
    };

    return (
        <>
            <style jsx>{`
                .avatar-sm {
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                .bg-purple {
                    background-color: #6f42c1 !important;
                }
                .bg-teal {
                    background-color: #20c997 !important;
                }
                .btn-outline-warning:hover, .btn-outline-danger:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
                    transition: all 0.2s ease;
                }
                .table th {
                    border-top: none !important;
                    font-weight: 600 !important;
                    font-size: 13px !important;
                    letter-spacing: 0.5px !important;
                    text-transform: uppercase !important;
                    color: #495057 !important;
                }
                .table td {
                    border-color: #f1f3f4 !important;
                }
                .table-hover tbody tr:hover {
                    background-color: #f8f9fa !important;
                }
                .btn-create {
                    background: linear-gradient(135deg, #6f42c1 0%, #e83e8c 100%);
                    border: none;
                    box-shadow: 0 4px 8px rgba(111, 66, 193, 0.3);
                }
                .btn-create:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 12px rgba(111, 66, 193, 0.4);
                }
            `}</style>
            
            <DefaultContainer
                title="Gestión de Administradores"
                breadcrumbItem="Administradores"
                card
            >
                <DefaultToolBar
                    left={
                        <div className="d-flex align-items-center">
                            <div className="me-4">
                                <h5 className="mb-0 text-dark">
                                    <i className="mdi mdi-shield-account text-primary me-2"></i>
                                    Administradores del Sistema
                                </h5>
                                <p className="text-muted mb-0 font-size-12">
                                    Gestiona usuarios con privilegios administrativos
                                </p>
                            </div>
                            
                            {/* Mini estadísticas */}
                            <div className="d-flex gap-2">
                                <div className="badge bg-primary font-size-11 px-3 py-2">
                                    <i className="mdi mdi-account-group me-1"></i>
                                    {stats.total} Total
                                </div>
                                <div className="badge bg-danger font-size-11 px-3 py-2">
                                    <i className="mdi mdi-crown me-1"></i>
                                    {stats.superAdmins} Super Admin
                                </div>
                                <div className="badge bg-success font-size-11 px-3 py-2">
                                    <i className="mdi mdi-shield-account me-1"></i>
                                    {stats.admins} Admin
                                </div>
                                {stats.others > 0 && (
                                    <div className="badge bg-info font-size-11 px-3 py-2">
                                        <i className="mdi mdi-account-multiple me-1"></i>
                                        {stats.others} Otros
                                    </div>
                                )}
                            </div>
                        </div>
                    }
                    right={
                        <div className="d-flex align-items-center gap-2">
                            <button
                                className="btn btn-create text-white waves-effect waves-light btn-sm d-flex align-items-center"
                                onClick={() => showModalAdminCreate(index)}
                                style={{ minWidth: '140px' }}
                            >
                                <i className="mdi mdi-plus-circle me-2 font-size-16"></i>
                                Nuevo Administrador
                            </button>
                        </div>
                    }
                />

                <div className="card shadow-sm border-0">
                    <div className="card-body p-0">
                        <DefaultTable
                            columns={columns}
                            objects={admins}
                            tableLoaded={!loadingAdmins}
                            pagination={true}
                            paginationSize={15}
                            order={true}
                            hover={true}
                        />
                    </div>
                </div>
            </DefaultContainer>
        </>
    );
};

export default List;
