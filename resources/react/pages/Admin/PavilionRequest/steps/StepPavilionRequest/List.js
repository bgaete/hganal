import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../../../components/default/DefaultContainer';
import DefaultTable from '../../../../../components/default/DefaultTable';
import moment from 'moment';
import { roomTypes } from '../../../../../helpers/mapper';
import useFetch from '../../../../../hooks/helpers/useFetch';
import { ServiceAdmin } from '../../../../../services/Service';
import { v4 as uuid } from 'uuid';
import { Link } from 'react-router-dom';
import ModalDetail from './ModalDetail';
import { button } from 'react-bootstrap-sweetalert/dist/styles/SweetAlertStyles';
import SweetAlert from 'sweetalert2';
import LabelRequestStatus from './LabelRequestStatus';
import Filters from './Filters';
import ModalEdit from './ModalEdit';
import { AuthContext } from '../../../../../context/AuthContext';
import toastr from 'toastr';
import { Alert } from 'reactstrap';
import { PavilionRequestContext } from '../../../../../context/Admin/PavilionRequestContext';
import { STEP_PAVILION_SCHEDULE } from '../../../../../context/Admin/PavilionRequestContext/data';

import useSchedulePavilionReservationEvents from '../../../../../hooks/useSchedulePavilionReservationEvents';

const List = () => {
    const { auth } = useContext(AuthContext);
    const { doFetch, response, loading, exception } = useFetch();
    const [show, setShow] = useState(false);
    const [messageAlert, setMessageAlert] = useState('');
    const [showModalDetail, setShowModalDetail] = useState(false);
    const [showModalEdit, setShowModalEdit] = useState(false);
    const [pavilionSelected, setPavilionSelected] = useState(null);

    const can = (permission) =>
        !!(auth.permissions || []).find((element) => element === permission);

    const {
        setStep,
        selectedPavilionReservation,
        loadingSchedulePavilion,
        getAllPavilionReservation,
        setSelectedReservation,
        filters, // Ahora obtenemos los filtros del contexto
    } = useContext(PavilionRequestContext);

    // Estilos CSS mejorados (mantener los mismos del código original)
    const enhancedStyles = `
        /* Estilos generales para la tabla */
        .table-enhanced {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
            overflow: hidden;
            margin: 20px 0;
        }

        /* Cabecera de la tabla */
        .table-enhanced thead th {
            background: #2a3042;
            color: white;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            font-size: 12px;
            padding: 15px 12px;
            border: none;
            position: sticky;
            top: 0;
            z-index: 10;
        }

        /* Filas de la tabla */
        .table-enhanced tbody tr {
            transition: all 0.3s ease;
            border-bottom: 1px solid #f1f3f4;
        }

        .table-enhanced tbody tr:hover {
            background: linear-gradient(135deg, #f8f9ff 0%, #fff5f5 100%);
            transform: translateY(-1px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .table-enhanced tbody tr:nth-child(even) {
            background-color: #fafbfc;
        }

        .table-enhanced tbody tr:nth-child(even):hover {
            background: linear-gradient(135deg, #f8f9ff 0%, #fff5f5 100%);
        }

        /* Celdas de la tabla */
        .table-enhanced td {
            padding: 12px;
            vertical-align: middle;
            border: none;
            font-size: 13px;
            line-height: 1.4;
        }

        /* Estilos para botones de acción */
        .action-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            margin: 0 2px;
            transition: all 0.3s ease;
            cursor: pointer;
            border: 2px solid transparent;
        }

        .action-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        .action-button.btn-info {
            background: linear-gradient(135deg, #36d1dc 0%, #5b86e5 100%);
            color: white;
        }

        .action-button.btn-info:hover {
            background: linear-gradient(135deg, #2bc7d3 0%, #4a7ce0 100%);
            border-color: #36d1dc;
        }

        .action-button.btn-success {
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
            color: #28a745;
        }

        .action-button.btn-success:hover {
            background: linear-gradient(135deg, #96e6e1 0%, #fcc9d9 100%);
            border-color: #28a745;
        }

        .action-button.btn-warning {
            background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
            color:rgb(42, 42, 42);
        }

        .action-button.btn-warning:hover {
            background: linear-gradient(135deg, #fde4c1 0%, #fab48a 100%);
            border-color: #ffc107;
        }

        .action-button.btn-danger {
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
            color: #dc3545;
        }

        .action-button.btn-danger:hover {
            background: linear-gradient(135deg, #ff8a8f 0%, #fdc0e3 100%);
            border-color: #dc3545;
        }

        .action-button.disabled {
            background: #e9ecef;
            color: #6c757d;
            cursor: not-allowed;
            opacity: 0.5;
        }

        .action-button.disabled:hover {
            transform: none;
            box-shadow: none;
        }

        /* Badges mejorados */
        .badge-enhanced {
            padding: 6px 12px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            display: inline-block;
            margin: 2px 0;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .badge-success-enhanced {
            background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
            color: #155724;
            border: 1px solid #c3e6cb;
            border-radius: 5px;
            padding: 3px 6px;
        }

        .badge-danger-enhanced {
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
            color: #721c24;
            border: 1px solid #f5c6cb;
            border-radius: 5px;
            padding: 3px 6px;
        }

        .badge-info-enhanced {
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
            color: #0c5460;
            border: 1px solid #bee5eb;
            border-radius: 5px;
            padding: 3px 6px;
        }

        .badge-warning-enhanced {
            background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
            color: #856404;
            border: 1px solid #fdeaa7;
            border-radius: 5px;
            padding: 3px 6px;
        }

        /* Estilos para información de contacto */
        .contact-info {
            font-size: 12px;
            line-height: 1.3;
        }

        .contact-info .name {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 2px;
        }

        .contact-info .email {
            color: #6c757d;
            font-style: italic;
        }

        .contact-info .phone {
            color: #007bff;
            font-family: 'Courier New', monospace;
        }

        /* Estilos para fechas */
        .date-info {
            font-size: 12px;
            line-height: 1.3;
        }

        .date-info .date {
            font-weight: 600;
            color: #2c3e50;
        }

        .date-info .time {
            color: #6c757d;
            font-family: 'Courier New', monospace;
            padding-top: 8px;
        }

        /* Estilo para el número de solicitud */
        .request-number {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            font-weight: 700;
            font-size: 14px;
            text-decoration: none;
            padding: 5px 10px;
            border-radius: 15px;
            border: 2px solid transparent;
            background-clip: padding-box;
            transition: all 0.3s ease;
        }

        .request-number:hover {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white !important;
            -webkit-text-fill-color: white;
            text-decoration: none;
            box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
        }

        /* Estilos para asignación de pabellón */
        .pavilion-assigned {
            color: #28a745;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .pavilion-unassigned {
            color: #dc3545;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        /* Tooltip personalizado */
        .tooltip-enhanced {
            position: relative;
            cursor: help;
        }

        .tooltip-enhanced:hover::after {
            content: attr(data-tooltip);
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: #333;
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 11px;
            white-space: nowrap;
            z-index: 1000;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        .tooltip-enhanced:hover::before {
            content: '';
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            border: 5px solid transparent;
            border-top-color: #333;
            z-index: 1000;
        }

        /* Estilos para cirugías */
        .surgery-badge {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: 600;
            margin: 2px;
            display: inline-block;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .no-surgery-badge {
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
            color: #721c24;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: 600;
            margin: 2px;
            display: inline-block;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        /* Animaciones */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .table-enhanced tbody tr {
            animation: fadeInUp 0.3s ease;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .action-button {
                width: 32px;
                height: 32px;
                margin: 0 1px;
            }

            .table-enhanced td {
                padding: 8px;
                font-size: 12px;
            }

            .contact-info,
            .date-info {
                font-size: 11px;
            }
        }

        /* Estilos para el contenedor de acciones */
        .actions-container {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            min-width: 280px;
        }

        /* Hover effects para iconos */
        .action-icon {
            transition: all 0.3s ease;
        }

        .action-icon:hover {
            transform: scale(1.2);
        }

        /* Información de filtros activos */
        .active-filters-info {
            background: linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%);
            border: 1px solid #bbdefb;
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 15px;
            font-size: 13px;
            color: #1565c0;
        }

        .active-filters-info strong {
            color: #0d47a1;
        }
    `;

    const nextStep = (id) => {
        setSelectedReservation(id);
        setStep(STEP_PAVILION_SCHEDULE);
    };

    // Función simplificada - ya no necesita manejar filtros de fecha
    const index = () => {
        getAllPavilionReservation();
    };

    // useEffect para cargar datos iniciales
    useEffect(() => {
        // Los datos se cargan automáticamente desde el contexto cuando cambian los filtros
        // No necesitamos hacer nada aquí ya que el contexto maneja la carga
    }, []);

    // Función para validar si se puede aceptar una reserva
    const canAcceptReservation = (row) => {
        if (row.reservation_status !== 'CREATED') return false;
        if (!row.pavilion || row.pavilion == null) return false;
        const nowDate = new Date();
        if (new Date(row.start_date).getTime() < nowDate.getTime()) return false;
        return true;
    };

    // Función para mostrar el motivo por el cual no se puede aceptar
    const getAcceptDisabledReason = (row) => {
        if (row.reservation_status !== 'CREATED') {
            return 'Solo se pueden aceptar solicitudes en estado CREATED';
        }
        if (!row.pavilion || row.pavilion == null) {
            return 'Debe asignar un pabellón antes de aceptar';
        }
        const nowDate = new Date();
        if (new Date(row.start_date).getTime() < nowDate.getTime()) {
            return 'Debe agendar un nuevo horario (fecha vencida)';
        }
        return '';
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

    const markAsPaid = (row) => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: 'Esta seguro de marcar como pagada la solicitud #' + row.id,
            icon: 'question',
            imageSize: '120x120',
            input: 'text',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Si, aceptar!',
            cancelButtonText: 'Cancelar',
            inputPlaceholder: 'Agregar comentario',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                doFetch(
                    {
                        url: `${ServiceAdmin.PAVILION_RESERVATION.MARK_AS_PAID}`,
                        method: 'post',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            pavilion_reservation_id: row.id,
                            justification: result.value,
                        }),
                    },
                    {
                        onSuccess: (response) => {
                            index();
                        },
                        onError: (response) => {
                            toastr.error(response.message);
                        },
                    }
                );
            }
        });
    };

    const accept = (row) => {
        const nowDate = new Date();

        if (row.reservation_status === 'CREATED') {
            if (row.pavilion == null) {
                SweetAlert.fire({
                    title: 'Pabellón no asignado',
                    text: 'Debe asignar un pabellón antes de aprobar la solicitud.',
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'Entendido'
                });
                return;
            }

            if (new Date(row.start_date).getTime() < nowDate.getTime()) {
                SweetAlert.fire({
                    title: 'Fecha vencida',
                    text: 'Debe agendar un nuevo horario antes de aprobar la solicitud.',
                    icon: 'warning',
                    confirmButtonColor: '#3085d6',
                    confirmButtonText: 'Entendido'
                });
                return;
            }

            SweetAlert.fire({
                title: '¿Estás seguro?',
                html: `¿Está seguro de aprobar la solicitud #${row.id}?<br><br>
                       <strong>Pabellón:</strong> ${row.pavilion.code}<br>
                       <strong>Fecha:</strong> ${moment(row.start_date).format('DD/MM/YYYY HH:mm')}`,
                icon: 'question',
                imageSize: '120x120',
                input: 'text',
                showCancelButton: true,
                confirmButtonColor: '#34C38F',
                cancelButtonColor: '#F46A6A',
                confirmButtonText: 'Sí, aceptar!',
                cancelButtonText: 'Cancelar',
                inputPlaceholder: 'Agregar justificación',
                reverseButtons: false,
            }).then((result) => {
                if (result.isConfirmed) {
                    doFetch(
                        {
                            url: `${ServiceAdmin.PAVILION_RESERVATION.ACCEPT}`,
                            method: 'post',
                            headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                pavilion_reservation_id: row.id,
                                justification: result.value,
                            }),
                        },
                        {
                            onSuccess: (response) => {
                                toastr.success('Solicitud aprobada exitosamente');
                                index();
                            },
                            onError: (response) => {
                                toastr.error(response.message || 'Error al aprobar la solicitud');
                                index();
                            },
                        }
                    );
                }
            });
        }

        if (row.reservation_status === 'REJECTED') {
            if (new Date(row.start_date).getTime() < nowDate.getTime()) {
                toastr.warning('Debe agendar un nuevo horario.');
            }
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: 'Se activará la solicitud #' + row.id,
                icon: 'question',
                imageSize: '120x120',
                input: 'text',
                showCancelButton: true,
                confirmButtonColor: '#34C38F',
                cancelButtonColor: '#F46A6A ',
                confirmButtonText: 'Si, aceptar!',
                cancelButtonText: 'Cancelar',
                inputPlaceholder: 'Agregar justificación',
                reverseButtons: false,
            }).then((result) => {
                if (result.isConfirmed) {
                    doFetch(
                        {
                            url: `${ServiceAdmin.PAVILION_RESERVATION.ACTIVATE}`,
                            method: 'post',
                            headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                pavilion_reservation_id: row.id,
                                justification: result.value,
                            }),
                        },
                        {
                            onSuccess: (response) => {
                                index();
                            },
                        }
                    );
                }
            });
        }

        if (row.reservation_status === 'CANCELLED') {
            if (new Date(row.start_date).getTime() < nowDate.getTime()) {
                toastr.warning('Debe agendar un nuevo horario.');
            }
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html: 'Se activará la solicitud #' + row.id,
                icon: 'question',
                imageSize: '120x120',
                input: 'text',
                showCancelButton: true,
                confirmButtonColor: '#34C38F',
                cancelButtonColor: '#F46A6A ',
                confirmButtonText: 'Si, aceptar!',
                cancelButtonText: 'Cancelar',
                inputPlaceholder: 'Agregar justificación',
                reverseButtons: false,
            }).then((result) => {
                if (result.isConfirmed) {
                    doFetch(
                        {
                            url: `${ServiceAdmin.PAVILION_RESERVATION.ACTIVATE}`,
                            method: 'post',
                            headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                pavilion_reservation_id: row.id,
                                justification: result.value,
                            }),
                        },
                        {
                            onSuccess: (response) => {
                                index();
                            },
                        }
                    );
                }
            });
        }
    };

    const reject = (id) => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: 'La solicitud #' + id + ' será rechazar.',
            icon: 'question',
            input: 'text',
            inputPlaceholder: 'Agregar justificación',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Si, rechazar!',
            cancelButtonText: 'No, rechazar!',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                doFetch(
                    {
                        url: `${ServiceAdmin.PAVILION_RESERVATION.REJECT}`,
                        method: 'post',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            pavilion_reservation_id: id,
                            justification: result.value,
                        }),
                    },
                    {
                        onSuccess: (response) => {
                            index();
                        },
                    }
                );
            }
        });
    };

    const cancel = (id) => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: 'La solicitud #' + id + ' será cancelada.',
            icon: 'question',
            input: 'text',
            inputPlaceholder: 'Agregar justificación',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Si, cancelar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                doFetch(
                    {
                        url: `${ServiceAdmin.PAVILION_RESERVATION.CANCEL}`,
                        method: 'post',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            pavilion_reservation_id: id,
                            justification: result.value,
                        }),
                    },
                    {
                        onSuccess: (response) => {
                            index();
                        },
                    }
                );
            }
        });
    };

    const setAnesthetist = (id) => {
        let pavilionReservation = selectedPavilionReservation.find(
            (pavilionReservation) => pavilionReservation.id === id
        );

        SweetAlert.fire({
            title: 'Ingrese el anestesista',
            html: 'Ingrese el anestesista para la solicitud #' + id,
            icon: 'question',
            input: 'text',
            inputPlaceholder: 'Ingrese el anestesista',
            inputValue: pavilionReservation.text_anesthetist_staff,
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Aceptar',
            cancelButtonText: 'Cancelar',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                doFetch(
                    {
                        url: `${ServiceAdmin.PAVILION_RESERVATION.SET_ANESTHETIST}`,
                        method: 'post',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            pavilion_reservation_id: id,
                            anesthetist: result.value,
                        }),
                    },
                    {
                        onSuccess: (response) => {
                            index();
                        },
                    }
                );
            }
        });
    };

    const runModalDetail = (row) => {
        setPavilionSelected(row);
        setShowModalDetail(true);
    };

    const runModalEdit = (row) => {
        setPavilionSelected(row);
        setShowModalEdit(true);
    };

    // Función para obtener información de filtros activos
    const getActiveFiltersInfo = () => {
        const activeFilters = [];

        if (filters.start_date && filters.end_date) {
            activeFilters.push(`📅 Período: ${moment(filters.start_date).format('DD/MM/YYYY')} - ${moment(filters.end_date).format('DD/MM/YYYY')}`);
        }

        if (filters.clinic_id && filters.clinic_id !== 'ALL') {
            activeFilters.push(`🏥 Clínica: ${filters.clinic_id}`);
        }

        if (filters.type && filters.type !== 'ALL') {
            const typeLabels = {
                'CREATED': 'Nuevas',
                'ACCEPTED': 'Aceptadas',
                'REJECTED': 'Rechazadas',
                'CANCELLED': 'Canceladas',
                'PATIENT_RECEIVED': 'Pacientes Recepcionados',
                'SURGERY_PERFORMED': 'Cirugías Realizadas'
            };
            activeFilters.push(`📋 Estado: ${typeLabels[filters.type] || filters.type}`);
        }

        if (filters.is_paid && filters.is_paid !== 'ALL') {
            activeFilters.push(`💰 Pago: ${filters.is_paid === '1' ? 'Pagadas' : 'Pendientes'}`);
        }

        return activeFilters;
    };

    const columns = [
        {
            text: 'Nº Solitud',
            dataField: 'id',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell ? (
                    <button
                        type="button"
                        className="btn btn-link request-number"
                        onClick={() => runModalDetail(row)}
                        title={`Detalle de la solicitud #${row.id}`}
                    >
                        #{cell}
                    </button>
                ) : null;
            },
        },
        {
            text: 'F. Solicitud',
            dataField: 'request_date',
            sort: true,
            classes: 'nowrap-cell align-top',
            headerClasses: 'nowrap-cell',
            formatter: (cell, row) => {
                return cell ? (
                    <div className="date-info">
                        <div className="date">
                            📅 {moment(cell).format('DD-MM-YYYY')}
                        </div>
                        <div className="time">
                            🕐 {moment(cell).format('HH:mm:ss')}
                        </div>
                    </div>
                ) : null;
            },
        },
        {
            text: 'Horario',
            dataField: 'start_date',
            sort: true,
            classes: 'nowrap-cell align-top',
            headerClasses: 'nowrap-cell',
            formatter: (cell, row) => {
                return cell ? (
                    <div className="date-info">
                        <div className="date">
                            📅 {moment(cell).format('DD-MM-YYYY')}
                        </div>
                        <div className="time">
                            ⏰ {moment(row.start_date).format('HH:mm')} - {moment(row.end_date).format('HH:mm')}
                        </div>
                    </div>
                ) : null;
            },
        },
        {
            text: 'Cirujano',
            dataField: 'surgeon',
            sort: true,
            classes: 'align-top',
            headerClasses: '',
            formatter: (cell, row) => {
                if (cell) {
                    return (
                        <div className="contact-info">
                            <div className="name">
                                👨‍⚕️ {
                                (() => {
                                    const parts = cell.first_name.trim().split(/\s+/);
                                    return parts.length === 1
                                        ? [
                                            cell.first_name,
                                            cell.last_name,
                                            cell.second_last_name
                                        ]
                                            .filter(Boolean)
                                            .join(' ')
                                        : cell.first_name;
                                })()
                            }
                            </div>
                            <div className="email">✉️ {cell.email}</div>
                            <div className="phone">
                                📞 {cell.phone_code} {cell.phone}
                            </div>
                        </div>
                    );
                }
            },
        },
        {
            text: 'Clínica',
            dataField: 'pavilion.clinic',
            sort: true,
            classes: 'align-top',
            headerClasses: '',
            formatter: (cell, row) => {
                return (
                    <div className="contact-info">
                        <div className="name">
                            🏥 {cell ? cell.name : 'Sin asignar'}
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Pabellón',
            dataField: 'pavilion',
            sort: true,
            classes: 'align-top',
            headerClasses: '',
            formatter: (cell, row) => {
                return (
                    <div>
                        {cell ? (
                            <div className="pavilion-assigned">
                                🏢 {cell.code}
                                <i className="mdi mdi-check-circle" title="Pabellón asignado"></i>
                            </div>
                        ) : (
                            <div className="pavilion-unassigned">
                                ⚠️ Sin asignar
                                <i className="mdi mdi-alert-circle" title="Requiere asignación de pabellón"></i>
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
            classes: 'align-top',
            headerClasses: '',
            formatter: (cell, row) => {
                if (cell) {
                    return (
                        <div className="contact-info">
                            <div className="name">
                                👤 {
                                (() => {
                                    const parts = cell.first_name.trim().split(/\s+/);
                                    return parts.length === 1
                                        ? [
                                            cell.first_name,
                                            cell.last_name,
                                            cell.second_last_name
                                        ]
                                            .filter(Boolean)
                                            .join(' ')
                                        : cell.first_name;
                                })()
                            }
                            </div>
                            <div className="email">✉️ {cell.email}</div>
                            <div className="phone">
                                📞 {cell.phone_code} {cell.phone}
                            </div>
                        </div>
                    );
                }
            },
        },
        {
            text: 'Cirugías',
            dataField: 'procedures',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell && cell.length ? (
                    cell.map((surgery) => (
                        <div key={uuid()}>
                            <span className="surgery-badge">
                                🔬 {surgery.code} - {surgery.iso}
                            </span>
                        </div>
                    ))
                ) : (
                    <div>
                        <span className="no-surgery-badge">
                            ❌ Sin Cirugías
                        </span>
                    </div>
                );
            },
        },
        {
            text: '¿Requiere Hospitalización?',
            dataField: 'is_hospitalized',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell ? (
                    <div>
                        <span className="badge-success-enhanced">
                            🏥 SÍ
                        </span>
                        <div style={{ fontSize: '11px', marginTop: '4px' }}>
                            <div>
                                <strong>🌙 Noches:</strong> {row.hospitalized_days}
                            </div>
                            <div>
                                <strong>🛏️ Habitación:</strong> {roomTypes[row.room_type]}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div>
                        <span className="badge-danger-enhanced">
                            🚫 NO
                        </span>
                    </div>
                );
            },
        },
        {
            text: '¿Requiere Anestesista?',
            dataField: 'require_anesthetist_staff',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell ? (
                    <div>
                        <span className="badge-warning-enhanced">
                            💉 SÍ
                        </span>
                        <div style={{ fontSize: '11px', marginTop: '4px' }}>
                            <strong>👨‍⚕️ Anestesista:</strong>{' '}
                            {row.text_anesthetist_staff
                                ? row.text_anesthetist_staff
                                : '❓ No Informado'}
                        </div>
                    </div>
                ) : (
                    <div>
                        <span className="badge-danger-enhanced">
                            🚫 NO
                        </span>
                    </div>
                );
            },
        },
        {
            text: 'Estado',
            dataField: 'reservation_status',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return <LabelRequestStatus status={cell} />;
            },
        },
        {
            text: 'Acciones',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                const canAccept = canAcceptReservation(row);
                const disabledReason = getAcceptDisabledReason(row);

                return (
                    <div className="actions-container">
                        {/* Botón Ver Detalle */}
                        <div
                            onClick={() => runModalDetail(row)}
                            className="action-button btn-info tooltip-enhanced"
                            data-tooltip="Ver detalle"
                        >
                            <i className="mdi mdi-eye-outline action-icon" />
                        </div>

                        {/* Botón Editar */}
                        {can('admin.pavilion-reservations.update') && (
                            <div
                                onClick={row.reservation_status === 'CREATED' ? () => runModalEdit(row) : null}
                                className={`action-button ${row.reservation_status === 'CREATED' ? 'btn-success' : 'disabled'} tooltip-enhanced`}
                                data-tooltip={row.reservation_status === 'CREATED' ? 'Editar solicitud' : 'No se puede editar'}
                            >
                                <i className="mdi mdi-pencil action-icon" />
                            </div>
                        )}

                        {/* Botón Calendario */}
                        {can('admin.schedule-pavilion-reservation.saveEventScheduleReservation') && (
                            <div
                                onClick={row.reservation_status === 'CREATED' ? () => nextStep(row.id) : null}
                                className={`action-button ${row.reservation_status === 'CREATED' ? 'btn-warning' : 'disabled'} tooltip-enhanced`}
                                data-tooltip={row.reservation_status === 'CREATED' ? 'Programar en calendario' : 'No disponible'}
                            >
                                <i className="mdi mdi-calendar-clock action-icon" />
                            </div>
                        )}

                        {/* Botón Aceptar */}
                        {can('admin.pavilion-reservations.update') && (
                            <div
                                onClick={canAccept ? () => accept(row) : null}
                                className={`action-button ${canAccept ? 'btn-success' : 'disabled'} tooltip-enhanced`}
                                data-tooltip={canAccept ? 'Aceptar solicitud' : disabledReason}
                            >
                                <i className="mdi mdi-check action-icon" />
                            </div>
                        )}

                        {/* Botón Rechazar/Cancelar */}
                        {can('admin.pavilion-reservations.reject') && (
                            <div
                                onClick={
                                    row.reservation_status === 'CREATED'
                                        ? () => reject(row.id)
                                        : row.reservation_status === 'ACCEPTED'
                                            ? () => cancel(row.id)
                                            : null
                                }
                                className={`action-button ${
                                    ['CREATED', 'ACCEPTED'].includes(row.reservation_status)
                                        ? 'btn-danger'
                                        : 'disabled'
                                } tooltip-enhanced`}
                                data-tooltip={
                                    row.reservation_status === 'CREATED'
                                        ? 'Rechazar solicitud'
                                        : row.reservation_status === 'ACCEPTED'
                                            ? 'Cancelar solicitud'
                                            : 'No disponible'
                                }
                            >
                                <i className="mdi mdi-close action-icon" />
                            </div>
                        )}

                        {/* Botón Anestesista */}
                        {can('admin.pavilion-reservations.update') && (
                            <div
                                onClick={row.require_anesthetist_staff ? () => setAnesthetist(row.id) : null}
                                className={`action-button ${row.require_anesthetist_staff ? 'btn-info' : 'disabled'} tooltip-enhanced`}
                                data-tooltip={row.require_anesthetist_staff ? 'Asignar anestesista' : 'No requiere anestesista'}
                            >
                                <i className="mdi mdi-account-star action-icon" />
                            </div>
                        )}

                        {/* Botón Marcar como Pagado */}
                        {can('admin.pavilion-reservations.markAsPaid') && (
                            <div
                                onClick={
                                    ['ACCEPTED', 'PATIENT_RECEIVED', 'SURGERY_PERFORMED'].includes(row.reservation_status) && row.is_paid === 0
                                        ? () => markAsPaid(row)
                                        : null
                                }
                                className={`action-button ${
                                    ['ACCEPTED', 'PATIENT_RECEIVED', 'SURGERY_PERFORMED'].includes(row.reservation_status) && row.is_paid === 0
                                        ? 'btn-success'
                                        : 'disabled'
                                } tooltip-enhanced`}
                                data-tooltip={
                                    ['ACCEPTED', 'PATIENT_RECEIVED', 'SURGERY_PERFORMED'].includes(row.reservation_status) && row.is_paid === 0
                                        ? 'Marcar como pagado'
                                        : 'No se puede marcar como pagado'
                                }
                            >
                                <i className="mdi mdi-cash action-icon" />
                            </div>
                        )}
                    </div>
                );
            },
        },
    ];

    return (
        <>
            <style>{enhancedStyles}</style>

            {/* Componente de filtros mejorado */}
            <Filters />

            {/* Información de filtros activos */}
            {getActiveFiltersInfo().length > 0 && (
                <div className="active-filters-info">
                    <strong>📋 Filtros Activos:</strong>
                    <br />
                    {getActiveFiltersInfo().map((filter, index) => (
                        <span key={index}>
                            {filter}
                            {index < getActiveFiltersInfo().length - 1 ? ' • ' : ''}
                        </span>
                    ))}
                </div>
            )}

            {/* Tabla mejorada */}
            <div className="table-enhanced">
                <DefaultTable
                    columns={columns}
                    objects={selectedPavilionReservation}
                    tableLoaded={loadingSchedulePavilion}
                    pagination={false}
                    order={false}
                    search={true}
                    searchPlaceholder="🔍 Buscar solicitudes..."
                />
            </div>

            {/* Información adicional del rango de fechas actual */}
            {filters.start_date && filters.end_date && (
                <div style={{
                    fontSize: '12px',
                    color: '#6c757d',
                    textAlign: 'center',
                    marginTop: '10px',
                    padding: '8px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '6px',
                    border: '1px solid #e9ecef'
                }}>
                    📊 Mostrando {selectedPavilionReservation.length} solicitudes del {moment(filters.start_date).format('DD/MM/YYYY')} al {moment(filters.end_date).format('DD/MM/YYYY')}
                </div>
            )}

            {show ? <AlertDanger /> : null}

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

            {showModalEdit && pavilionSelected ? (
                <ModalEdit
                    pavilionReservation={pavilionSelected}
                    setPavilionReservation={setPavilionSelected}
                    index={index}
                    show={showModalEdit}
                    handleClose={() => {
                        setShowModalEdit(false);
                        setPavilionSelected(null);
                    }}
                />
            ) : null}
        </>
    );
};

export default List;
