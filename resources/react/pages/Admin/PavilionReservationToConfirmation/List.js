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
import ModalMarkPavilionReservationToConfirmation from './ModalMarkPavilionReservationToConfirmation';
import usePavilionReservationToConfirmation from '../../../hooks/usePavilionReservationToConfirmation';

const List = () => {
    const { doFetch, response, loading, exception } = useFetch();
    const [show, setShow] = useState(false);
    const [messageAlert, setMessageAlert] = useState('');
    const [showModalDetail, setShowModalDetail] = useState(false);
    const [
        showModalMarkPavilionReservationToConfirmation,
        setShowModalMarkPavilionReservationToConfirmation,
    ] = useState(false);
    const [pavilionSelected, setPavilionSelected] = useState(null);
    const {
        getPavilionReservationToConfirmations,
        pavilionReservationsToConfirmations,
        loadingPavilionReservationsToConfirmations,
    } = usePavilionReservationToConfirmation();

    useEffect(() => {
        index();
    }, []);

    const index = () => {
        getPavilionReservationToConfirmations();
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

    const markPavilionReservationToConfirmation = (row) => {
        setPavilionSelected(row);
        setShowModalMarkPavilionReservationToConfirmation(true);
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
                    <div className="btn btn-link">#{cell}</div>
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
                    <div>
                        <div className="font-12">
                            <b>Fecha:</b> {moment(cell).format('DD-MM-YYYY')}
                        </div>
                        <div className="font-12">
                            <b>Hora:</b> {moment(cell).format('HH:mm:ss')}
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
                    <div>
                        <div className="font-12">
                            <b>Fecha:</b> {moment(cell).format('DD-MM-YYYY')}
                        </div>
                        <div className="font-12">
                            <b>Hora:</b>{' '}
                            {moment(row.start_date).format('HH:mm')} -{' '}
                            {moment(row.end_date).format('HH:mm')}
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
                        <div>
                            <div className="font-12">
                                <b>{cell.full_name}</b>
                            </div>
                            <div className="font-12">{cell.email}</div>
                            <div className="font-12">
                                {cell.phone_code} {cell.phone}
                            </div>
                        </div>
                    );
                }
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
                        <div className="font-12">
                            <b>{cell ? cell.code : 'Sin asignar'}</b>
                        </div>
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
                return (
                    <div>
                        <div className="font-12">
                            <b>{cell.full_name}</b>
                        </div>
                        <div className="font-12">{cell.email}</div>
                        <div className="font-12">
                            {cell.phone_code} {cell.phone}
                        </div>
                    </div>
                );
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
                            <label className="d-block font-size-12 badge bg-info text-left">
                                <b>{surgery.code}</b>
                                <span>{surgery.iso}</span>
                            </label>
                        </div>
                    ))
                ) : (
                    <div>
                        <label className="d-block font-size-12 badge bg-danger">
                            Sin Cirugías
                        </label>
                    </div>
                );
            },
        },
        {
            text: (
                <span>
                    ¿Require
                    <br />
                    Hospitalización?
                </span>
            ),
            dataField: 'is_hospitalized',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return cell ? (
                    <div>
                        <label className="d-block font-size-12 badge bg-success">
                            SI
                        </label>
                        <label className="d-block font-size-12">
                            <b>Noches de Hospitalización:</b>{' '}
                            {row.hospitalized_days}
                        </label>
                        <label className="d-block font-size-12">
                            <b>Tipo de Habitación :</b>{' '}
                            {roomTypes[row.room_type]}
                        </label>
                    </div>
                ) : (
                    <div>
                        <label className="d-block font-size-12 badge bg-danger">
                            NO
                        </label>
                    </div>
                );
            },
        },
        {
            text: (
                <span>
                    ¿Require
                    <br />
                    Anestesista?
                </span>
            ),
            dataField: 'require_anesthetist_staff',
            sort: true,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell) => {
                return cell ? (
                    <label className="d-block font-size-12 badge bg-success">
                        SI
                    </label>
                ) : (
                    <label className="d-block font-size-12 badge bg-danger">
                        NO
                    </label>
                );
            },
        },
        // {
        //     text: 'Estado',
        //     dataField: 'reservation_status',
        //     sort: true,
        //     classes: 'nowrap-cell nowrap-cell-no-min align-top',
        //     headerClasses: 'nowrap-cell nowrap-cell-no-min',
        //     formatter: (cell) => {
        //         return <LabelRequestStatus status={cell} />;
        //     },
        // },
        {
            text: 'Acciones',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return (
                    <div className="row px-3" style={{ width: 'max-content' }}>
                        <div className="col-auto px-1">
                            <div
                                onClick={() => runModalDetail(row)}
                                className="text-info pointer mx-1"
                                title="Detalle"
                            >
                                <i className="mdi mdi-eye-outline font-size-18 icon-zoom" />
                            </div>
                        </div>
                        <div className="col-auto px-1">
                            {row.reservation_status === 'PATIENT_RECEIVED' ? (
                                <div
                                    onClick={() =>
                                        markPavilionReservationToConfirmation(
                                            row
                                        )
                                    }
                                    className="text-success icon-pointer mx-2"
                                    title="Marcar como paciente recepcionado"
                                >
                                    <i className="mdi  mdi-check font-size-18 icon-zoom" />
                                </div>
                            ) : (
                                <div
                                    onClick={null}
                                    className="opacity-40 mx-2 disabled"
                                    title="Marcar como paciente recepcionado"
                                >
                                    <i className="mdi  mdi-check font-size-18" />
                                </div>
                            )}
                        </div>
                    </div>
                );
            },
        },
    ];

    return (
        <DefaultContainer
            title="Reservas para confirmar"
            breadcrumbItem="Reservas para confirmar"
            card
        >
            <Filters
                getPavilionReservationToConfirmations={
                    getPavilionReservationToConfirmations
                }
            />

            <DefaultTable
                columns={columns}
                objects={pavilionReservationsToConfirmations}
                tableLoaded={loadingPavilionReservationsToConfirmations}
                pagination={false}
                order={false}
            />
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
            {showModalMarkPavilionReservationToConfirmation &&
                pavilionSelected ? (
                <ModalMarkPavilionReservationToConfirmation
                    pavilionReservation={pavilionSelected}
                    index={index}
                    show={showModalMarkPavilionReservationToConfirmation}
                    handleClose={() => {
                        setShowModalMarkPavilionReservationToConfirmation(
                            false
                        );
                        setPavilionSelected(null);
                    }}
                />
            ) : null}
        </DefaultContainer>
    );
};

export default List;
