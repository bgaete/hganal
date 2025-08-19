import React, { useContext, useEffect, useState, useRef } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultPatientTable from '../../../components/default/DefaultPatientTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import { PatientContext } from '../../../context/Admin/PatientContext';
import usePatients from '../../../hooks/usePatients';
import { ServiceAdmin } from '../../../services/Service';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';
import { useHistory } from 'react-router-dom';

const List = () => {
    const { patients, totalPatients, loadingPatients, getPatients } =
        usePatients();

    const { showModalPatientCreate, showModalPatientEdit } =
        useContext(PatientContext);
    const history = useHistory();

    const [page, setPage] = useState(1);
    const [sizePerPage, setSizePerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [typingTimeout, setTypingTimeout] = useState(null);

    useEffect(() => {
        getPatients(page, sizePerPage, searchTerm);
    }, [page, sizePerPage, searchTerm, getPatients]);

    const handleTableChange = (type, { page, sizePerPage }) => {
        setPage(page);
        setSizePerPage(sizePerPage);
    };

    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearchTerm(val);

        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }

        setTypingTimeout(setTimeout(() => {}, 500));
    };

    const patientDetail = (patientId) => {
        history.push(
            ADMIN_ROUTES.DETAIL_PATIENT.path.replace(':patient_id', patientId)
        );
    };

    // Función para generar avatar de paciente
    const generatePatientAvatar = (firstName, lastName) => {
        const initials = `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
        const colors = [
            'bg-primary', 'bg-success', 'bg-info', 'bg-warning', 
            'bg-danger', 'bg-secondary', 'bg-purple', 'bg-teal', 'bg-pink'
        ];
        const colorIndex = (firstName?.charCodeAt(0) || 0) % colors.length;
        
        return (
            <div className={`avatar-sm rounded-circle d-inline-flex align-items-center justify-content-center ${colors[colorIndex]} text-white fw-bold me-2`}
                 style={{ width: '40px', height: '40px', fontSize: '14px' }}>
                {initials}
            </div>
        );
    };

    // Función para formatear tipo de ID
    const formatIdType = (type) => {
        const types = {
            'RUT': { text: 'RUT', class: 'bg-primary' },
            'CI': { text: 'CI', class: 'bg-success' },
            'PASSPORT': { text: 'PASS', class: 'bg-info' },
            'DNI': { text: 'DNI', class: 'bg-warning' },
            'OTHER': { text: 'OTRO', class: 'bg-secondary' }
        };
        
        const typeInfo = types[type] || { text: type, class: 'bg-secondary' };
        
        return (
            <span className={`badge ${typeInfo.class} font-size-10 px-2 py-1`}>
                {typeInfo.text}
            </span>
        );
    };

    // Función para obtener género por nombre (aproximación)
    const getGenderIcon = (firstName) => {
        const femaleNames = ['maria', 'ana', 'carmen', 'laura', 'patricia', 'sofia', 'elena', 'andrea', 'soledad', 'magdalena', 'marisol', 'claudia', 'marcela','cristina', 'isidora', 'gloria', 'alejandra', 'camila', 'fernanda', 'isidora', 'jacqueline', 'paula', 'jocelyn', 'carolina','valentina', 'paz', 'KARLYRAIS', 'daniela', 'pamela', 'emma', 'nelly', 'eugenia', 'francisca'];
        const name = firstName?.toLowerCase() || '';
        
        for (let femaleName of femaleNames) {
            if (name.includes(femaleName)) {
                return { icon: 'human-female', color: 'text-pink' };
            }
        }
        return { icon: 'human-male', color: 'text-primary' };
    };

    const columns = [
        {
            text: '#',
            dataField: 'id',
            sort: false,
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
            text: 'Paciente',
            dataField: 'first_name',
            sort: false,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '280px' },
            formatter: (cell, row) => {
                const genderInfo = getGenderIcon(row.first_name);
                
                return (
                    <div className="d-flex align-items-center">
                        {generatePatientAvatar(row.first_name, row.last_name)}
                        <div className="flex-grow-1">
                            <div className="d-flex align-items-center mb-1">
                                <h6 className="mb-0 font-size-14 text-dark me-2">
                                    {`${row.first_name || ''} ${row.last_name || ''} ${row.second_last_name || ''}`.trim()}
                                </h6>
                                <i className={`mdi mdi-${genderInfo.icon} ${genderInfo.color}`}></i>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                                {formatIdType(row.id_number_type)}
                                <span className="text-muted font-size-12">
                                    {row.id_number}
                                </span>
                            </div>
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Información de Contacto',
            dataField: 'email',
            sort: false,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '220px' },
            formatter: (cell, row) => (
                <div>
                    <div className="d-flex align-items-center mb-1">
                        <i className="mdi mdi-email-outline text-primary me-2"></i>
                        <span className="font-size-13 text-dark">{cell || 'Sin email'}</span>
                    </div>
                    {row.phone && (
                        <div className="d-flex align-items-center">
                            <i className="mdi mdi-phone-outline text-success me-2"></i>
                            <span className="font-size-12 text-muted">
                                {row.phone_code} {row.phone}
                            </span>
                        </div>
                    )}
                    {row.address && (
                        <div className="d-flex align-items-center">
                            <i className="mdi mdi-map-marker-outline text-info me-2"></i>
                            <span className="font-size-11 text-muted">
                                {row.address.substring(0, 30)}...
                            </span>
                        </div>
                    )}
                </div>
            ),
        },
        {
            text: 'Estado del Paciente',
            dataField: 'status',
            sort: false,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '140px' },
            formatter: (cell, row) => {
                // Simular estado basado en datos disponibles
                const hasCompleteInfo = row.email && row.phone;
                const isActive = row.last_visit ? new Date(row.last_visit) > new Date(Date.now() - 90*24*60*60*1000) : false;
                
                return (
                    <div className="d-flex flex-column align-items-center gap-1">
                        {hasCompleteInfo ? (
                            <span className="badge bg-success-subtle text-success font-size-10 px-2 py-1">
                                <i className="mdi mdi-check-circle me-1"></i>
                                Datos Completos
                            </span>
                        ) : (
                            <span className="badge bg-warning-subtle text-warning font-size-10 px-2 py-1">
                                <i className="mdi mdi-alert me-1"></i>
                                Datos Incompletos
                            </span>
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
            style: { width: '120px' },
            formatter: (cell, row) => (
                <div className="d-flex justify-content-center gap-1">
                    <button
                        onClick={() => patientDetail(row.id)}
                        className="btn btn-outline-info btn-sm rounded-circle p-0"
                        style={{ width: '32px', height: '32px' }}
                        title="Ver Historial Médico"
                    >
                        <i className="mdi mdi-account-details font-size-14"></i>
                    </button>
                    
                    <button
                        onClick={() =>
                            showModalPatientEdit(row.id, () =>
                                getPatients(page, sizePerPage, searchTerm)
                            )
                        }
                        className="btn btn-outline-warning btn-sm rounded-circle p-0"
                        style={{ width: '32px', height: '32px' }}
                        title="Editar Datos del Paciente"
                    >
                        <i className="mdi mdi-pencil font-size-14"></i>
                    </button>
                </div>
            ),
        },
    ];

    const download = () => {
        const url = new URL(ServiceAdmin.PATIENTS.EXPORT, window.location.origin);
        if (searchTerm) {
            url.searchParams.append('search', searchTerm);
        }
        window.open(url.toString(), '_blank');
    };

    // Estadísticas calculadas
    const stats = {
        total: totalPatients || 0,
        showing: patients?.length || 0,
        page: page,
        totalPages: Math.ceil((totalPatients || 0) / sizePerPage),
        withCompleteData: patients?.filter(p => p.email && p.phone)?.length || 0,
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
                .bg-pink {
                    background-color: #e83e8c !important;
                }
                .text-pink {
                    color: #e83e8c !important;
                }
                .btn-outline-info:hover, .btn-outline-warning:hover {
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
                .bg-warning-subtle {
                    background-color: rgba(255, 193, 7, 0.1) !important;
                }
                .bg-info-subtle {
                    background-color: rgba(13, 110, 253, 0.1) !important;
                }
                .bg-secondary-subtle {
                    background-color: rgba(108, 117, 125, 0.1) !important;
                }
                .search-box {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border: 2px solid #e9ecef;
                    border-radius: 25px;
                    transition: all 0.3s ease;
                }
                .search-box:focus {
                    border-color: #007bff;
                    box-shadow: 0 4px 12px rgba(0, 123, 255, 0.15);
                    background: white;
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
                .btn-download {
                    background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                    border: none;
                    box-shadow: 0 4px 8px rgba(40, 167, 69, 0.3);
                }
                .btn-download:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 12px rgba(40, 167, 69, 0.4);
                }
            `}</style>

            <DefaultContainer
                title="Gestión de Pacientes"
                breadcrumbItem="Pacientes"
                card
            >
                <DefaultToolBar
                    left={
                        <div className="d-flex align-items-center">
                            <div className="me-4">
                                <h5 className="mb-0 text-dark">
                                    <i className="mdi mdi-account-heart text-primary me-2"></i>
                                    Base de Datos de Pacientes
                                </h5>
                                <p className="text-muted mb-0 font-size-12">
                                    Gestiona la información médica de todos los pacientes
                                </p>
                            </div>
                            
                            {/* Estadísticas inline */}
                            <div className="d-flex gap-2">
                                <div className="badge bg-primary font-size-11 px-3 py-2">
                                    <i className="mdi mdi-account-group me-1"></i>
                                    {stats.total} Total
                                </div>
                                <div className="badge bg-info font-size-11 px-3 py-2">
                                    <i className="mdi mdi-eye me-1"></i>
                                    {stats.showing} Mostrando
                                </div>
                                <div className="badge bg-success font-size-11 px-3 py-2">
                                    <i className="mdi mdi-check-circle me-1"></i>
                                    {stats.withCompleteData} Completos
                                </div>
                                <div className="badge bg-secondary font-size-11 px-3 py-2">
                                    <i className="mdi mdi-book-open-page-variant me-1"></i>
                                    Pág. {stats.page}/{stats.totalPages}
                                </div>
                            </div>
                        </div>
                    }
                    right={
                        <div className="d-flex align-items-center gap-2">
                            {/* Búsqueda mejorada */}
                            <div className="position-relative">
                                <input
                                    type="text"
                                    className="form-control search-box ps-4"
                                    placeholder="Buscar pacientes..."
                                    style={{ minWidth: '200px' }}
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                />
                                <i className="mdi mdi-magnify position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                                {searchTerm && (
                                    <button
                                        className="btn btn-sm position-absolute top-50 end-0 translate-middle-y me-2 p-0"
                                        onClick={() => setSearchTerm('')}
                                        style={{ width: '20px', height: '20px' }}
                                    >
                                        <i className="mdi mdi-close text-muted font-size-12"></i>
                                    </button>
                                )}
                            </div>

                            <button
                                className="btn btn-create text-white waves-effect waves-light btn-sm d-flex align-items-center"
                                onClick={() =>
                                    showModalPatientCreate(() =>
                                        getPatients(page, sizePerPage, searchTerm)
                                    )
                                }
                                style={{ minWidth: '130px' }}
                            >
                                <i className="mdi mdi-plus-circle me-2 font-size-16"></i>
                                Nuevo Paciente
                            </button>

                            <button
                                className="btn btn-download text-white waves-effect waves-light btn-sm d-flex align-items-center"
                                onClick={download}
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
                        <DefaultPatientTable
                            columns={columns}
                            objects={patients}
                            tableLoaded={!loadingPatients}
                            pagination={true}
                            page={page}
                            sizePerPage={sizePerPage}
                            totalSize={totalPatients}
                            onTableChange={handleTableChange}
                            search={false}
                            hover={true}
                        />
                    </div>
                </div>
            </DefaultContainer>
        </>
    );
};

export default List;
