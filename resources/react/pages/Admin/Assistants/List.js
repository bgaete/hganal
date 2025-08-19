import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { AssistantContext } from '../../../context/Admin/AssistantContext';
import useAssistants from '../../../hooks/useAssistants';
import useAssistantSurgeon from '../../../hooks/useAssistantSurgeon';
import { AuthContext } from '../../../context/AuthContext';

import { v4 as uuid } from 'uuid';

const List = () => {
    const { assistants, loadingAssistants, getAssistants, destroyAssistant } =
        useAssistants();

    const {
        showModalAssistantCreate,
        showModalAssistantEdit,
        showModalAddSurgeon,
    } = useContext(AssistantContext);

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getAssistants().then();
    };

    // Función para generar avatar con iniciales
    const generateAvatar = (firstName, lastName) => {
        const initials = `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
        const colors = [
            'bg-primary', 'bg-success', 'bg-info', 'bg-warning', 
            'bg-danger', 'bg-secondary', 'bg-dark'
        ];
        const colorIndex = (firstName?.charCodeAt(0) || 0) % colors.length;
        
        return (
            <div className={`avatar-sm rounded-circle d-inline-flex align-items-center justify-content-center ${colors[colorIndex]} text-white fw-bold me-2`}
                 style={{ width: '32px', height: '32px', fontSize: '12px' }}>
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
            text: 'Asistente',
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
            text: 'Cirujanos Asignados',
            dataField: 'surgeons',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '220px' },
            formatter: (cell, row) => {
                if (!cell || cell.length === 0) {
                    return (
                        <div className="text-center py-2">
                            <div className="text-muted font-size-12 mb-1">
                                <i className="mdi mdi-account-off-outline"></i>
                            </div>
                            <span className="badge bg-light text-muted font-size-10">
                                Sin cirujanos asignados
                            </span>
                        </div>
                    );
                }

                return (
                    <div className="surgeons-list">
                        {cell.slice(0, 2).map((surgeon) => (
                            <div key={uuid()} className="d-flex align-items-center mb-1">
                                <div className="avatar-xs rounded-circle bg-success d-inline-flex align-items-center justify-content-center me-2"
                                     style={{ width: '20px', height: '20px' }}>
                                    <i className="mdi mdi-account text-white" style={{ fontSize: '10px' }}></i>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="font-size-12 text-dark fw-medium">
                                        {surgeon.full_name}
                                    </div>
                                    <div className="font-size-10 text-muted">
                                        {surgeon.id_number}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {cell.length > 2 && (
                            <span className="badge bg-primary font-size-10 px-2 py-1">
                                +{cell.length - 2} más
                            </span>
                        )}
                        {cell.length > 0 && (
                            <div className="mt-1">
                                <span className="badge bg-success-subtle text-success font-size-10 px-2 py-1">
                                    <i className="mdi mdi-check-circle me-1"></i>
                                    {cell.length} asignado{cell.length > 1 ? 's' : ''}
                                </span>
                            </div>
                        )}
                    </div>
                );
            },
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
                    <button
                        onClick={() => showModalAssistantEdit(row.id, index)}
                        className="btn btn-outline-warning btn-sm rounded-circle p-0"
                        style={{ width: '32px', height: '32px' }}
                        title="Editar Asistente"
                    >
                        <i className="mdi mdi-pencil font-size-14"></i>
                    </button>
                    
                    <button
                        onClick={() => showModalAddSurgeon(row.id, index)}
                        className="btn btn-outline-primary btn-sm rounded-circle p-0"
                        style={{ width: '32px', height: '32px' }}
                        title="Asignar Cirujano"
                    >
                        <i className="mdi mdi-account-plus font-size-14"></i>
                    </button>
                    
                    {/* Botón de eliminar comentado */}
                    {/*
                    <button
                        onClick={() => destroyAssistant(row.id, row.first_name)}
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

    return (
        <>
            <style jsx>{`
                .avatar-sm {
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                .avatar-xs {
                    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                }
                .surgeons-list {
                    max-height: 120px;
                    overflow-y: auto;
                }
                .surgeons-list::-webkit-scrollbar {
                    width: 4px;
                }
                .surgeons-list::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 2px;
                }
                .surgeons-list::-webkit-scrollbar-thumb {
                    background: #ccc;
                    border-radius: 2px;
                }
                .surgeons-list::-webkit-scrollbar-thumb:hover {
                    background: #999;
                }
                .btn-outline-warning:hover, .btn-outline-primary:hover, .btn-outline-danger:hover {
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
            `}</style>
            
            <DefaultContainer
                title="Gestión de Asistentes"
                breadcrumbItem="Asistentes"
                card
            >
                <DefaultToolBar
                    left={
                        <div className="d-flex align-items-center">
                            <div className="me-3">
                                <h5 className="mb-0 text-dark">
                                    <i className="mdi mdi-account-group text-primary me-2"></i>
                                    Asistentes Médicos
                                </h5>
                                <p className="text-muted mb-0 font-size-12">
                                    Gestiona los asistentes y sus cirujanos asignados
                                </p>
                            </div>
                        </div>
                    }
                    right={
                        <div className="d-flex align-items-center gap-2">
                            <div className="d-flex align-items-center me-3">
                                <span className="badge bg-primary font-size-12 px-3 py-2">
                                    <i className="mdi mdi-account-multiple me-1"></i>
                                    {assistants?.length || 0} Asistentes
                                </span>
                            </div>
                            <button
                                className="btn btn-primary waves-effect waves-light btn-sm d-flex align-items-center"
                                onClick={() => showModalAssistantCreate(index)}
                                style={{ minWidth: '120px' }}
                            >
                                <i className="mdi mdi-plus-circle me-2 font-size-16"></i>
                                Nuevo Asistente
                            </button>
                        </div>
                    }
                />

                <div className="card shadow-sm border-0">
                    <div className="card-body p-0">
                        <DefaultTable
                            columns={columns}
                            objects={assistants}
                            tableLoaded={loadingAssistants}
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
