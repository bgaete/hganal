import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { ServiceAdmin } from '../../../services/Service';
import { SurgeonContext } from '../../../context/Admin/SurgeonContext';
import SweetAlert from 'sweetalert2';
import useSurgeons from '../../../hooks/useSurgeons';
import { Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';
import ActiveControl from '../../components/ActiveControl';
import useDiscountSurgeonProcedure from '../../../hooks/useDiscountSurgeonProcedure';

const List = () => {
    const {
        surgeons,
        loadingSurgeons,
        getSurgeons,
        destroySurgeon,
        setDefaultStaffAnesthetist,
    } = useSurgeons();

    const { showModalSurgeonCreate, showModalSurgeonEdit } =
        useContext(SurgeonContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getSurgeons();
    };

    const active = (id, active) => {
        setDefaultStaffAnesthetist(active, id, surgeons);
    };

    // Función para generar avatar con iniciales
    const generateAvatar = (fullName) => {
        const names = fullName?.split(' ') || [];
        const initials = `${names[0]?.charAt(0) || ''}${names[1]?.charAt(0) || ''}`.toUpperCase();
        const colors = [
            'bg-primary', 'bg-success', 'bg-info', 'bg-warning', 
            'bg-danger', 'bg-secondary', 'bg-dark', 'bg-purple'
        ];
        const colorIndex = (fullName?.charCodeAt(0) || 0) % colors.length;
        
        return (
            <div className={`avatar-sm rounded-circle d-inline-flex align-items-center justify-content-center ${colors[colorIndex]} text-white fw-bold me-2`}
                 style={{ width: '40px', height: '40px', fontSize: '14px' }}>
                {initials}
            </div>
        );
    };

    // Función para formatear el tipo de ID
    const formatIdType = (type) => {
        const types = {
            'RUT': { text: 'RUT', class: 'bg-primary' },
            'CI': { text: 'CI', class: 'bg-success' },
            'PASSPORT': { text: 'PASS', class: 'bg-info' },
            'OTHER': { text: 'OTRO', class: 'bg-secondary' }
        };
        
        const typeInfo = types[type] || { text: type, class: 'bg-secondary' };
        
        return (
            <span className={`badge ${typeInfo.class} font-size-10 px-2 py-1`}>
                {typeInfo.text}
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
            text: 'Cirujano',
            dataField: 'full_name',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '280px' },
            formatter: (cell, row) => (
                <div className="d-flex align-items-center">
                    {generateAvatar(row.full_name)}
                    <div className="flex-grow-1">
                        <h6 className="mb-1 font-size-14 text-dark">
                            {row.full_name}
                        </h6>
                        <div className="d-flex align-items-center gap-2">
                            {formatIdType(row.id_number_type)}
                            <span className="text-muted font-size-12">
                                {row.id_number}
                            </span>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            text: 'Contacto',
            dataField: 'email',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '200px' },
            formatter: (cell, row) => (
                <div>
                    <div className="d-flex align-items-center mb-1">
                        <i className="mdi mdi-email-outline text-primary me-2"></i>
                        <span className="font-size-13 text-dark">{cell}</span>
                    </div>
                    {row.phone && (
                        <div className="d-flex align-items-center">
                            <i className="mdi mdi-phone-outline text-success me-2"></i>
                            <span className="font-size-12 text-muted">
                                {row.phone_code} {row.phone}
                            </span>
                        </div>
                    )}
                </div>
            ),
        },
        {
            text: 'Configuración',
            dataField: 'is_staff_anesthetist',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '160px' },
            formatter: (cell, row) => (
                <div className="d-flex flex-column align-items-center gap-2">
                    <div className="d-flex align-items-center">
                        <div className="me-2">
                            <i className="mdi mdi-medical-bag text-info me-1"></i>
                            <span className="font-size-11 text-muted">Anestesista:</span>
                        </div>
                        <ActiveControl
                            status={cell}
                            id={row.id}
                            callback={() => active(row.id, !cell)}
                        />
                    </div>
                    
                    <div className="d-flex align-items-center">
                        <i className="mdi mdi-hospital-building me-2 text-secondary"></i>
                        {row.is_block ? (
                            <span className="badge bg-success-subtle text-success font-size-10 px-2 py-1">
                                <i className="mdi mdi-check-circle me-1"></i>
                                Es de Bloque
                            </span>
                        ) : (
                            <span className="badge bg-danger-subtle text-danger font-size-10 px-2 py-1">
                                <i className="mdi mdi-close-circle me-1"></i>
                                No es de Bloque
                            </span>
                        )}
                    </div>
                </div>
            ),
        },
        {
            text: 'Acciones',
            dataField: 'actions',
            sort: false,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '140px' },
            formatter: (cell, row) => (
                <div className="d-flex justify-content-center gap-1">
                    <Link
                        to={ADMIN_ROUTES.HISTORICAL_INTERVENTION_SURGEON.path.replace(
                            ':surgeon_id',
                            row.id
                        )}
                        className="btn btn-outline-info btn-sm rounded-circle p-0 text-decoration-none"
                        style={{ width: '32px', height: '32px' }}
                        title="Histórico de Intervenciones"
                    >
                        <i className="mdi mdi-history font-size-14 d-flex align-items-center justify-content-center h-100"></i>
                    </Link>
                    
                    <Link
                        to={ADMIN_ROUTES.DETAIL_SURGEON.path.replace(
                            ':surgeon_id',
                            row.id
                        )}
                        className="btn btn-outline-warning btn-sm rounded-circle p-0 text-decoration-none"
                        style={{ width: '32px', height: '32px' }}
                        title="Editar Cirujano"
                    >
                        <i className="mdi mdi-pencil font-size-14 d-flex align-items-center justify-content-center h-100"></i>
                    </Link>
                    
                    {/* Botón de eliminar comentado */}
                    {/*
                    <button
                        onClick={() => destroySurgeon(row.id, row.full_name)}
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

    const download = () => {
        window.open(ServiceAdmin.SURGEONS.EXPORT, '_blank');
    };

    // Estadísticas de cirujanos
    const stats = {
        total: surgeons?.length || 0,
        anesthetists: surgeons?.filter(s => s.is_staff_anesthetist)?.length || 0,
        blockSurgeons: surgeons?.filter(s => s.is_block)?.length || 0,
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
                .btn-outline-info:hover, .btn-outline-warning:hover, .btn-outline-danger:hover {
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
                .bg-success-subtle {
                    background-color: rgba(25, 135, 84, 0.1) !important;
                }
                .bg-danger-subtle {
                    background-color: rgba(220, 53, 69, 0.1) !important;
                }
                .stats-card {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border: none;
                    color: white;
                }
                .stats-card .card-body {
                    padding: 1rem;
                }
                .btn-download {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    border: none;
                    box-shadow: 0 4px 8px rgba(40, 167, 69, 0.3);
                }
                .btn-download:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 12px rgba(40, 167, 69, 0.4);
                }
                .btn-create {
                    background: linear-gradient(135deg, #007bff 0%, #6610f2 100%);
                    border: none;
                    box-shadow: 0 4px 8px rgba(0, 123, 255, 0.3);
                }
                .btn-create:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 12px rgba(0, 123, 255, 0.4);
                }
            `}</style>
            
            <DefaultContainer
                title="Gestión de Cirujanos"
                breadcrumbItem="Cirujanos"
                card
            >
                <DefaultToolBar
                    left={
                        <div className="d-flex align-items-center">
                            <div className="me-4">
                                <h5 className="mb-0 text-dark">
                                    <i className="mdi mdi-doctor text-primary me-2"></i>
                                    Cirujanos
                                </h5>
                                <p className="text-muted mb-0 font-size-12">
                                    Gestiona los cirujanos y sus configuraciones
                                </p>
                            </div>
                            
                            {/* Mini estadísticas */}
                            <div className="d-flex gap-2">
                                <div className="badge bg-primary font-size-11 px-3 py-2">
                                    <i className="mdi mdi-account-group me-1"></i>
                                    {stats.total} Total
                                </div>
                                <div className="badge bg-info font-size-11 px-3 py-2">
                                    <i className="mdi mdi-medical-bag me-1"></i>
                                    {stats.anesthetists} Anestesistas
                                </div>
                                <div className="badge bg-success font-size-11 px-3 py-2">
                                    <i className="mdi mdi-hospital-building me-1"></i>
                                    {stats.blockSurgeons} de Bloque
                                </div>
                            </div>
                        </div>
                    }
                    right={
                        <div className="d-flex align-items-center gap-2">
                            <button
                                className="btn btn-create text-white waves-effect waves-light btn-sm d-flex align-items-center"
                                onClick={() => showModalSurgeonCreate(index)}
                                style={{ minWidth: '130px' }}
                            >
                                <i className="mdi mdi-plus-circle me-2 font-size-16"></i>
                                Nuevo Cirujano
                            </button>

                            <button
                                className="btn btn-download text-white waves-effect waves-light btn-sm d-flex align-items-center"
                                onClick={() => download()}
                                style={{ minWidth: '120px' }}
                            >
                                <i className="mdi mdi-file-excel me-2 font-size-16"></i>
                                Exportar Excel
                            </button>
                        </div>
                    }
                />

                <div className="card shadow-sm border-0">
                    <div className="card-body p-0">
                        <DefaultTable
                            columns={columns}
                            objects={surgeons}
                            tableLoaded={!loadingSurgeons}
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
