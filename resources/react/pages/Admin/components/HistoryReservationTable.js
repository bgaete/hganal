import React from 'react';
import DefaultTable from '../../../components/default/DefaultTable';
import ModalDetail from '../PavilionRequest/steps/StepPavilionRequest/ModalDetail';
import moment from 'moment';
import { roomTypes } from '../../../helpers/mapper';
import LabelRequestStatus from '../PavilionRequest/steps/StepPavilionRequest/LabelRequestStatus';

const HistoryReservationTable = ({ objects, tableLoaded }) => {
    const [showModalDetail, setShowModalDetail] = React.useState(false);
    const [pavilionReservationSelected, setPavilionReservationSelected] =
        React.useState(null);

    const runModalDetail = (row) => {
        setPavilionReservationSelected(row);
        setShowModalDetail(true);
    };

    // Función para generar avatar del cirujano
    const generateSurgeonAvatar = (fullName) => {
        const names = fullName?.split(' ') || [];
        const initials = `${names[0]?.charAt(0) || ''}${names[1]?.charAt(0) || ''}`.toUpperCase();
        const colors = ['bg-primary', 'bg-success', 'bg-info', 'bg-warning', 'bg-danger'];
        const colorIndex = (fullName?.charCodeAt(0) || 0) % colors.length;
        
        return (
            <div className={`avatar-xs rounded-circle d-inline-flex align-items-center justify-content-center ${colors[colorIndex]} text-white fw-bold me-2`}
                 style={{ width: '24px', height: '24px', fontSize: '10px' }}>
                {initials}
            </div>
        );
    };

    // Función para formatear fechas y horas de manera más visual
    const formatDateTime = (date, showTime = true) => {
        if (!date) return null;
        
        const momentDate = moment(date);
        const isToday = momentDate.isSame(moment(), 'day');
        const isTomorrow = momentDate.isSame(moment().add(1, 'day'), 'day');
        const isYesterday = momentDate.isSame(moment().subtract(1, 'day'), 'day');
        
        let dateLabel = momentDate.format('DD/MM/YYYY');
        if (isToday) dateLabel = 'Hoy';
        else if (isTomorrow) dateLabel = 'Mañana';
        else if (isYesterday) dateLabel = 'Ayer';
        
        return (
            <div className="d-flex flex-column">
                <span className="font-size-12 text-dark fw-medium">
                    <i className="mdi mdi-calendar-outline text-primary me-1"></i>
                    {dateLabel}
                </span>
                {showTime && (
                    <span className="font-size-11 text-muted">
                        <i className="mdi mdi-clock-outline me-1"></i>
                        {momentDate.format('HH:mm')}
                    </span>
                )}
            </div>
        );
    };

    const columns = [
        {
            text: 'Solicitud',
            dataField: 'id',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '100px' },
            formatter: (cell, row) => (
                <button
                    type="button"
                    className="btn btn-link p-0 text-decoration-none"
                    onClick={() => runModalDetail(row)}
                    title={`Ver detalle de la solicitud #${cell}`}
                >
                    <div className="d-flex flex-column align-items-center">
                        <span className="badge bg-primary font-size-11 px-2 py-1 mb-1">
                            #{cell}
                        </span>
                        <i className="mdi mdi-eye-outline text-info font-size-12"></i>
                    </div>
                </button>
            ),
        },
        {
            text: 'Fechas',
            dataField: 'request_date',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { width: '160px' },
            formatter: (cell, row) => (
                <div className="d-flex flex-column gap-2">
                    <div>
                        <div className="font-size-11 text-muted mb-1">Solicitado:</div>
                        {formatDateTime(cell)}
                    </div>
                    {row.start_date && (
                        <div>
                            <div className="font-size-11 text-muted mb-1">Programado:</div>
                            {formatDateTime(row.start_date, false)}
                        </div>
                    )}
                </div>
            ),
        },
        {
            text: 'Horario',
            dataField: 'start_date',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '120px' },
            formatter: (cell, row) => {
                if (!cell) return null;
                
                const duration = moment(row.end_date).diff(moment(row.start_date), 'hours', true);
                
                return (
                    <div className="d-flex flex-column align-items-center">
                        <div className="badge bg-info-subtle text-info font-size-11 px-2 py-1 mb-1">
                            <i className="mdi mdi-clock-outline me-1"></i>
                            {moment(row.start_date).format('HH:mm')} - {moment(row.end_date).format('HH:mm')}
                        </div>
                        <span className="font-size-10 text-muted">
                            {duration.toFixed(1)}h
                        </span>
                    </div>
                );
            },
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
                        {generateSurgeonAvatar(cell.full_name)}
                        <div className="flex-grow-1">
                            <div className="font-size-13 text-dark fw-medium mb-1">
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
            text: 'Ubicación',
            dataField: 'pavilion',
            sort: true,
            classes: 'align-middle',
            headerClasses: 'bg-light',
            style: { width: '150px' },
            formatter: (cell, row) => (
                <div className="d-flex flex-column gap-1">
                    <div className="d-flex align-items-center">
                        <i className="mdi mdi-hospital-building text-primary me-2"></i>
                        <div>
                            <div className="font-size-12 text-dark fw-medium">
                                {row.pavilion?.clinic?.name || 'Sin clínica'}
                            </div>
                            <div className="font-size-11 text-muted">
                                Pabellón: {cell?.code || 'Sin asignar'}
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            text: 'Hospitalización',
            dataField: 'is_hospitalized',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '140px' },
            formatter: (cell, row) => {
                if (!cell) {
                    return (
                        <span className="badge bg-danger-subtle text-danger font-size-11 px-2 py-1">
                            <i className="mdi mdi-close-circle me-1"></i>
                            No requiere
                        </span>
                    );
                }
                
                return (
                    <div className="d-flex flex-column align-items-center gap-1">
                        <span className="badge bg-success-subtle text-success font-size-11 px-2 py-1">
                            <i className="mdi mdi-check-circle me-1"></i>
                            Sí requiere
                        </span>
                        <div className="font-size-10 text-muted text-center">
                            <div>{row.hospitalized_days} noche{row.hospitalized_days > 1 ? 's' : ''}</div>
                            <div>{roomTypes[row.room_type]}</div>
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Anestesia',
            dataField: 'require_anesthetist_staff',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '100px' },
            formatter: (cell, row) => {
                if (cell) {
                    return (
                        <span className="badge bg-success-subtle text-success font-size-11 px-2 py-1">
                            <i className="mdi mdi-medical-bag me-1"></i>
                            Sí
                        </span>
                    );
                } else {
                    return (
                        <span className="badge bg-secondary-subtle text-secondary font-size-11 px-2 py-1">
                            <i className="mdi mdi-close me-1"></i>
                            No
                        </span>
                    );
                }
            },
        },
        {
            text: 'Estado',
            dataField: 'reservation_status',
            sort: true,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '120px' },
            formatter: (cell, row) => (
                <div className="d-flex justify-content-center">
                    <LabelRequestStatus status={cell} />
                </div>
            ),
        },
        {
            text: 'Acciones',
            dataField: 'actions',
            sort: false,
            classes: 'text-center align-middle',
            headerClasses: 'text-center bg-light',
            style: { width: '80px' },
            formatter: (cell, row) => (
                <button
                    onClick={() => runModalDetail(row)}
                    className="btn btn-outline-info btn-sm rounded-circle p-0"
                    style={{ width: '32px', height: '32px' }}
                    title="Ver detalle completo"
                >
                    <i className="mdi mdi-eye font-size-14"></i>
                </button>
            ),
        },
    ];

    return (
        <>
            <style jsx>{`
                .avatar-xs {
                    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                }
                .btn-outline-info:hover {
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
                .bg-info-subtle {
                    background-color: rgba(13, 110, 253, 0.1) !important;
                }
                .bg-success-subtle {
                    background-color: rgba(25, 135, 84, 0.1) !important;
                }
                .bg-danger-subtle {
                    background-color: rgba(220, 53, 69, 0.1) !important;
                }
                .bg-secondary-subtle {
                    background-color: rgba(108, 117, 125, 0.1) !important;
                }
                .btn-link:hover {
                    transform: scale(1.05);
                    transition: transform 0.2s ease;
                }
                .medical-card {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    border-radius: 8px;
                    padding: 8px;
                }
            `}</style>
            
            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <DefaultTable
                        columns={columns}
                        objects={objects}
                        tableLoaded={tableLoaded}
                        pagination={true}
                        paginationSize={15}
                        order={true}
                        hover={true}
                    />
                </div>
            </div>

            {pavilionReservationSelected ? (
                <ModalDetail
                    pavilionReservation={pavilionReservationSelected}
                    show={showModalDetail}
                    handleClose={() => {
                        setShowModalDetail(false);
                        setPavilionReservationSelected(null);
                    }}
                />
            ) : null}
        </>
    );
};

export default HistoryReservationTable;
