import React, { useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import moment from 'moment';
import { roomTypes } from '../../../helpers/mapper';
import useFetch from '../../../hooks/helpers/useFetch';
import { ServiceAdmin } from '../../../services/Service';
import { v4 as uuid } from 'uuid';
import ModalDetail from './ModalDetail';
import { button } from 'react-bootstrap-sweetalert/dist/styles/SweetAlertStyles';
import LabelRequestStatus from './LabelRequestStatus';
import Filters from './Filters';
import ModalMarkPatientReception from './ModalMarkPatientReception';
import usePatientReception from '../../../hooks/usePatientReception';

const List = () => {
    const { doFetch, response, loading, exception } = useFetch();
    const [show, setShow] = useState(false);
    const [messageAlert, setMessageAlert] = useState('');
    const [showModalDetail, setShowModalDetail] = useState(false);
    const [showModalMarkPatientReception, setShowModalMarkPatientReception] =
        useState(false);
    const [pavilionSelected, setPavilionSelected] = useState(null);
    const {
        getPavilionReservationPatientReceptions,
        pavilionReservationsReception,
        loadingPavilionReservationsReception,
    } = usePatientReception();

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getPavilionReservationPatientReceptions();
    };

    function AlertDanger() {
        return (
            <>
                <br />
                <Alert
                    show={show}
                    variant="danger"
                    onClose={() => setShow(false)}
                    dismissible
                >
                    <label>{messageAlert}</label>
                </Alert>
            </>
        );
    }

    const runModalDetail = (row) => {
        setPavilionSelected(row);
        setShowModalDetail(true);
    };

    const markPatientReception = (row) => {
        setPavilionSelected(row);
        setShowModalMarkPatientReception(true);
    };

    // Función para generar avatar de persona
    const generatePersonAvatar = (fullName, type = 'patient') => {
        const names = fullName?.split(' ') || [];
        const initials = `${names[0]?.charAt(0) || ''}${names[1]?.charAt(0) || ''}`.toUpperCase();
        
        const colors = {
            patient: ['bg-info', 'bg-primary', 'bg-success', 'bg-warning'],
            surgeon: ['bg-danger', 'bg-dark', 'bg-secondary', 'bg-purple']
        };
        
        const colorArray = colors[type] || colors.patient;
        const colorIndex = (fullName?.charCodeAt(0) || 0) % colorArray.length;
        
        return (
            <div className={`avatar-xs rounded-circle d-inline-flex align-items-center justify-content-center ${colorArray[colorIndex]} text-white fw-bold me-2`}
                 style={{ width: '28px', height: '28px', fontSize: '11px' }}>
                {initials}
            </div>
        );
    };

    // Función para formatear fechas de manera inteligente
    const formatSmartDate = (date) => {
        if (!date) return null;
        
        const momentDate = moment(date);
        const isToday = momentDate.isSame(moment(), 'day');
        const isTomorrow = momentDate.isSame(moment().add(1, 'day'), 'day');
        const isYesterday = momentDate.isSame(moment().subtract(1, 'day'), 'day');
        
        let dateLabel = momentDate.format('DD/MM');
        if (isToday) dateLabel = 'Hoy';
        else if (isTomorrow) dateLabel = 'Mañana';
        else if (isYesterday) dateLabel = 'Ayer';
        
        return { label: dateLabel, time: momentDate.format('HH:mm'), full: momentDate };
    };

    // Función para determinar prioridad por tiempo
    const getPriorityStatus = (startDate) => {
        if (!startDate) return { class: 'secondary', text: 'Sin programar', icon: 'clock-outline' };
        
        const now = moment();
        const appointment = moment(startDate);
        const diffHours = appointment.diff(now, 'hours');
        
        if (diffHours < 2 && diffHours > 0) {
            return { class: 'danger', text: 'Urgente', icon: 'alert-circle' };
        } else if (diffHours <= 24 && diffHours > 0) {
            return { class: 'warning', text: 'Próximo', icon: 'clock-fast' };
        } else if (diffHours > 24) {
            return { class: 'success', text: 'Programado', icon: 'calendar-check' };
        } else {
            return { class: 'secondary', text: 'Vencido', icon: 'calendar-remove' };
        }
    };

    const columns = [
        {
            text: 'Solicitud',
            dataField: 'id',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '100px' },
            formatter: (cell, row) => {
                const priority = getPriorityStatus(row.start_date);
                
                return (
                    <div className="d-flex flex-column align-items-center">
                        <button
                            type="button"
                            className="btn btn-link p-0 text-decoration-none mb-1"
                            onClick={() => runModalDetail(row)}
                            title={`Ver detalle de la solicitud #${cell}`}
                        >
                            <span className="badge bg-primary font-size-11 px-2 py-1">
                                #{cell}
                            </span>
                        </button>
                        <span className={`badge bg-${priority.class}-subtle text-${priority.class} font-size-10 px-2 py-1`}>
                            <i className={`mdi mdi-${priority.icon} me-1`}></i>
                            {priority.text}
                        </span>
                    </div>
                );
            },
        },
        {
            text: 'Programación',
            dataField: 'start_date',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '140px' },
            formatter: (cell, row) => {
                const requestDate = formatSmartDate(row.request_date);
                const scheduleDate = formatSmartDate(row.start_date);
                
                return (
                    <div className="d-flex flex-column gap-1">
                        <div className="text-center">
                            <div className="font-size-11 text-muted mb-1">Solicitado:</div>
                            <span className="badge bg-secondary-subtle text-secondary font-size-10 px-2 py-1">
                                <i className="mdi mdi-calendar-plus me-1"></i>
                                {requestDate?.label} {requestDate?.time}
                            </span>
                        </div>
                        
                        {scheduleDate && (
                            <div className="text-center">
                                <div className="font-size-11 text-muted mb-1">Programado:</div>
                                <span className="badge bg-primary-subtle text-primary font-size-10 px-2 py-1">
                                    <i className="mdi mdi-calendar-clock me-1"></i>
                                    {scheduleDate.label} {scheduleDate.time}
                                </span>
                                {row.end_date && (
                                    <div className="font-size-10 text-muted mt-1">
                                        hasta {moment(row.end_date).format('HH:mm')}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            },
        },
        {
            text: 'Paciente',
            dataField: 'patient',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '200px' },
            formatter: (cell, row) => (
                <div className="d-flex align-items-center">
                    {generatePersonAvatar(cell?.full_name, 'patient')}
                    <div className="flex-grow-1">
                        <div className="font-size-13 text-dark fw-medium mb-1">
                            {cell?.full_name || 'Sin nombre'}
                        </div>
                        <div className="d-flex align-items-center mb-1">
                            <i className="mdi mdi-email-outline text-primary me-1" style={{ fontSize: '10px' }}></i>
                            <span className="font-size-11 text-muted">{cell?.email}</span>
                        </div>
                        <div className="d-flex align-items-center">
                            <i className="mdi mdi-phone-outline text-success me-1" style={{ fontSize: '10px' }}></i>
                            <span className="font-size-11 text-muted">{cell?.phone_code} {cell?.phone}</span>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            text: 'Cirujano',
            dataField: 'surgeon',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '200px' },
            formatter: (cell, row) => {
                if (!cell) return <span className="text-muted font-size-12">Sin asignar</span>;
                
                return (
                    <div className="d-flex align-items-center">
                        {generatePersonAvatar(cell.full_name, 'surgeon')}
                        <div className="flex-grow-1">
                            <div className="font-size-13 text-dark fw-medium mb-1">
                                <i className="mdi mdi-doctor text-primary me-1"></i>
                                {cell.full_name}
                            </div>
                            <div className="d-flex align-items-center mb-1">
                                <i className="mdi mdi-email-outline text-primary me-1" style={{ fontSize: '10px' }}></i>
                                <span className="font-size-11 text-muted">{cell.email}</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <i className="mdi mdi-phone-outline text-success me-1" style={{ fontSize: '10px' }}></i>
                                <span className="font-size-11 text-muted">{cell.phone_code} {cell.phone}</span>
                            </div>
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Ubicación & Procedimientos',
            dataField: 'pavilion',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { minWidth: '220px' },
            formatter: (cell, row) => (
                <div className="d-flex flex-column gap-2">
                    <div className="d-flex align-items-center">
                        <i className="mdi mdi-hospital-building text-primary me-2"></i>
                        <div>
                            <div className="font-size-12 text-dark fw-medium">
                                {cell?.clinic?.name || 'Sin clínica'}
                            </div>
                            <div className="font-size-11 text-muted">
                                Pabellón: {cell?.code || 'Sin asignar'}
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <div className="font-size-11 text-muted mb-1">Procedimientos:</div>
                        <div className="d-flex flex-wrap gap-1">
                            {row.procedures && row.procedures.length ? (
                                row.procedures.slice(0, 2).map((procedure) => (
                                    <span key={uuid()} className="badge bg-info-subtle text-info font-size-10 px-2 py-1">
                                        {procedure.code}
                                    </span>
                                ))
                            ) : (
                                <span className="badge bg-danger-subtle text-danger font-size-10 px-2 py-1">
                                    Sin procedimientos
                                </span>
                            )}
                            {row.procedures && row.procedures.length > 2 && (
                                <span className="badge bg-secondary font-size-10 px-2 py-1">
                                    +{row.procedures.length - 2}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ),
        },
        {
            text: 'Servicios Médicos',
            dataField: 'is_hospitalized',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '160px' },
            formatter: (cell, row) => (
                <div className="d-flex flex-column gap-2">
                    <div>
                        <div className="font-size-11 text-muted mb-1">Hospitalización:</div>
                        {cell ? (
                            <div className="d-flex flex-column align-items-center gap-1">
                                <span className="badge bg-success-subtle text-success font-size-10 px-2 py-1">
                                    <i className="mdi mdi-bed me-1"></i>
                                    Sí requiere
                                </span>
                                <div className="font-size-10 text-muted text-center">
                                    <div>{row.hospitalized_days} noche{row.hospitalized_days > 1 ? 's' : ''}</div>
                                    <div>{roomTypes[row.room_type]}</div>
                                </div>
                            </div>
                        ) : (
                            <span className="badge bg-secondary-subtle text-secondary font-size-10 px-2 py-1">
                                <i className="mdi mdi-close me-1"></i>
                                No requiere
                            </span>
                        )}
                    </div>
                    
                    <div>
                        <div className="font-size-11 text-muted mb-1">Anestesia:</div>
                        {row.require_anesthetist_staff ? (
                            <span className="badge bg-warning-subtle text-warning font-size-10 px-2 py-1">
                                <i className="mdi mdi-medical-bag me-1"></i>
                                Sí requiere
                            </span>
                        ) : (
                            <span className="badge bg-secondary-subtle text-secondary font-size-10 px-2 py-1">
                                <i className="mdi mdi-close me-1"></i>
                                No requiere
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
            style: { width: '120px' },
            formatter: (cell, row) => {
                const canReceive = row.reservation_status === 'ACCEPTED';
                
                return (
                    <div className="d-flex justify-content-center gap-1">
                        <button
                            onClick={() => runModalDetail(row)}
                            className="btn btn-outline-info btn-sm rounded-circle p-0"
                            style={{ width: '32px', height: '32px' }}
                            title="Ver detalle completo"
                        >
                            <i className="mdi mdi-eye font-size-14"></i>
                        </button>
                        
                        {canReceive ? (
                            <button
                                onClick={() => markPatientReception(row)}
                                className="btn btn-outline-success btn-sm rounded-circle p-0"
                                style={{ width: '32px', height: '32px' }}
                                title="Marcar como recepcionado"
                            >
                                <i className="mdi mdi-account-check font-size-14"></i>
                            </button>
                        ) : (
                            <button
                                className="btn btn-outline-secondary btn-sm rounded-circle p-0 opacity-50"
                                style={{ width: '32px', height: '32px' }}
                                disabled
                                title="Recepción no disponible"
                            >
                                <i className="mdi mdi-account-off font-size-14"></i>
                            </button>
                        )}
                    </div>
                );
            },
        },
    ];

    // Estadísticas para el dashboard
    const stats = {
        total: pavilionReservationsReception?.length || 0,
        accepted: pavilionReservationsReception?.filter(r => r.reservation_status === 'ACCEPTED')?.length || 0,
        today: pavilionReservationsReception?.filter(r => 
            moment(r.start_date).isSame(moment(), 'day')
        )?.length || 0,
        urgent: pavilionReservationsReception?.filter(r => {
            const diffHours = moment(r.start_date).diff(moment(), 'hours');
            return diffHours < 2 && diffHours > 0;
        })?.length || 0,
    };

    return (
        <>
            <style jsx>{`
                .avatar-xs {
                    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                }
                .bg-purple {
                    background-color: #6f42c1 !important;
                }
                .btn-outline-info:hover, .btn-outline-success:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
                    transition: all 0.2s ease;
                }
                .table th {
                    border-top: none !important;
                    font-weight: 600 !important;
                    font-size: 12px !important;
                    letter-spacing: 0.5px !important;
                    text-transform: uppercase !important;
                    color: #495057 !important;
                    padding: 12px 8px !important;
                }
                .table td {
                    border-color: #f1f3f4 !important;
                    padding: 12px 8px !important;
                    vertical-align: middle !important;
                }
                .table-hover tbody tr:hover {
                    background-color: #f8f9fa !important;
                }
                .bg-primary-subtle {
                    background-color: rgba(13, 110, 253, 0.1) !important;
                }
                .bg-success-subtle {
                    background-color: rgba(25, 135, 84, 0.1) !important;
                }
                .bg-danger-subtle {
                    background-color: rgba(220, 53, 69, 0.1) !important;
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
            `}</style>

            <DefaultContainer
                title="Recepción de Pacientes"
                breadcrumbItem="Recepciones"
                card
            >
                {/* Header con estadísticas */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body py-3">
                                <div className="d-flex align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                        <div className="me-4">
                                            <h5 className="mb-0 text-dark">
                                                <i className="mdi mdi-account-check text-primary me-2"></i>
                                                Reservas para Recepcionar
                                            </h5>
                                            <p className="text-muted mb-0 font-size-12">
                                                Gestiona la recepción de pacientes programados
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="d-flex gap-3">
                                        <div className="text-center">
                                            <div className="badge bg-primary font-size-14 px-3 py-2 mb-1">
                                                {stats.total}
                                            </div>
                                            <div className="font-size-11 text-muted">Total</div>
                                        </div>
                                        
                                        <div className="text-center">
                                            <div className="badge bg-success font-size-14 px-3 py-2 mb-1">
                                                {stats.accepted}
                                            </div>
                                            <div className="font-size-11 text-muted">Aceptadas</div>
                                        </div>
                                        
                                        <div className="text-center">
                                            <div className="badge bg-info font-size-14 px-3 py-2 mb-1">
                                                {stats.today}
                                            </div>
                                            <div className="font-size-11 text-muted">Hoy</div>
                                        </div>
                                        
                                        {stats.urgent > 0 && (
                                            <div className="text-center">
                                                <div className="badge bg-danger font-size-14 px-3 py-2 mb-1">
                                                    {stats.urgent}
                                                </div>
                                                <div className="font-size-11 text-muted">Urgentes</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filtros */}
                <Filters
                    getPavilionReservationPatientReceptions={
                        getPavilionReservationPatientReceptions
                    }
                />

                {/* Tabla principal */}
                <div className="card shadow-sm border-0">
                    <div className="card-body p-0">
                        <DefaultTable
                            columns={columns}
                            objects={pavilionReservationsReception}
                            tableLoaded={loadingPavilionReservationsReception}
                            pagination={true}
                            paginationSize={10}
                            order={true}
                            hover={true}
                        />
                    </div>
                </div>

                {/* Alertas */}
                {show ? <AlertDanger /> : null}

                {/* Modales */}
                {showModalDetail && pavilionSelected ? (
                    <ModalDetail
                        pavilionReservation={pavilionSelected}
                        show={showModalDetail}
                        handleClose={() => {
                            setShowModalDetail(false);
                            setPavilionSelected(null);
                        }}
                    />
                ) : null}

                {showModalMarkPatientReception && pavilionSelected ? (
                    <ModalMarkPatientReception
                        pavilionReservation={pavilionSelected}
                        index={index}
                        show={showModalMarkPatientReception}
                        handleClose={() => {
                            setShowModalMarkPatientReception(false);
                            setPavilionSelected(null);
                        }}
                    />
                ) : null}
            </DefaultContainer>
        </>
    );
};

export default List;
