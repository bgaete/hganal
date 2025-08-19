import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import { ServicePostoperative } from '../../../services/Service';
import { AuthContext } from '../../../context/AuthContext';
import ModalCreateEvent from './Components/ModalCreateEvent';
import { Link } from 'react-router-dom';
import SweetAlert from 'sweetalert2';
import { ADMIN_ROUTES } from '../../../routes/AdminRoutes';
import toastr from 'toastr';
import ModalMarkPavilionReservationToConfirmation from '../PavilionReservationToConfirmation/ModalMarkPavilionReservationToConfirmation';
import usePavilionReservationToConfirmation from '../../../hooks/usePavilionReservationToConfirmation';

const FilterType = {
    ALL: 'all',
    DISCHARGED: 'discharged',
    NOT_DISCHARGED: 'not_discharged'
}

const Postoperative = () => {
    const { auth } = useContext(AuthContext);
    const [date, setDate] = useState(new Date());
    const [postoperatives, setPostoperatives] = useState([]);
    const [loadingPostoperatives, setLoadingPostoperatives] = useState(false);
    const [filteredPostoperatives, setFilteredPostoperatives] = useState([]);
    const [filterBy, setFilterBy] = useState(FilterType.NOT_DISCHARGED);
    const [pavilionSelected, setPavilionSelected] = useState(null);
    const {
        getPavilionReservationToConfirmations,
        pavilionReservationsToConfirmations,
        loadingPavilionReservationsToConfirmations,
    } = usePavilionReservationToConfirmation();

    const index = () => {
        getPostoperatives()
    };

    const [
        showModalMarkPavilionReservationToConfirmation,
        setShowModalMarkPavilionReservationToConfirmation,
    ] = useState(false);

    const runModalDetail = (row) => {
        setPavilionSelected(row.pavilion_reservation);
        setShowModalDetail(true);
    };

    const markPavilionReservationToConfirmation = (row) => {
        setPavilionSelected(row.pavilion_reservation);
        setShowModalMarkPavilionReservationToConfirmation(true);
    };

    useEffect(() => {
        const filter = localStorage.getItem('postoperative-filter-force');
        if (filter) {
            const { date, filterBy } = JSON.parse(filter);
            setDate(new Date(date));
            setFilterBy(filterBy);
        }
        localStorage.removeItem('postoperative-filter-force');
    }, []);

    useEffect(() => {
        getPostoperatives();
    }, [date]);

    useEffect(() => {
        if (filterBy === FilterType.ALL) {
            setFilteredPostoperatives(postoperatives);
        } else if (filterBy === FilterType.DISCHARGED) {
            setFilteredPostoperatives(postoperatives.filter(postoperative => postoperative.is_discharged));
        } else if (filterBy === FilterType.NOT_DISCHARGED) {
            setFilteredPostoperatives(postoperatives.filter(postoperative => !postoperative.is_discharged));
        }
    }, [filterBy, postoperatives]);

    useEffect(() => {
        const stringify = JSON.stringify({ date, filterBy });
        localStorage.setItem('postoperative-filter', stringify);
    }, [date, filterBy]);

    const getPostoperatives = () => {
        setLoadingPostoperatives(true);
        fetch(
            ServicePostoperative.INDEX.replace(
                ':date',
                moment(date).format('YYYY-MM-DD')
            ),
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + auth.token ?? '',
                },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPostoperatives(data.data.patient_rosters);
                }
            })
            .finally(() => {
                setLoadingPostoperatives(false);
            });
    };

    const discharger = (postoperative_id) => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html: '¿Estas seguro que deseas dar de alta a este paciente?',
            icon: 'question',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#34C38F',
            cancelButtonColor: '#F46A6A ',
            confirmButtonText: 'Confirmar',
            cancelButtonText: 'Cancelar',
            reverseButtons: false,
        }).then((result) => {
            if (result.isConfirmed) {
                // setSending(true);
                fetch(ServicePostoperative.DISCHARGE, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + auth.token ?? '',
                    },
                    body: JSON.stringify({ postoperative_id: postoperative_id }),
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            getPostoperatives();
                            toastr.success(data.message);
                        }

                        if (data.status === 'error') {
                            toastr.error(data.message);
                        }
                    })
                    .finally(() => {
                        // setSending(false);
                    });
            }
        });
    };

    const can = (permission) =>
        !!(auth.permissions || []).find((element) => element === permission);

    const columns = [
        {
            text: 'Fecha Cirugía',
            dataField: 'pavilion_reservation.start_date',
            sort: true,
            formatter: (cell, row) => {
                return (
                    <div className="text-center">
                        {moment(cell).format('DD/MM/YYYY')}
                    </div>
                );
            },
        },
        {
            text: 'Nº Pabellón',
            dataField: 'pavilion_reservation.pavilion.name',
            sort: true,
        },
        {
            text: 'Paciente',
            dataField: 'pavilion_reservation.patient.full_name',
            sort: true,
        },
        {
            text: 'RUT Paciente',
            dataField: 'pavilion_reservation.patient.id_number',
            sort: true,
        },
        {
            text: 'Cirujano',
            dataField: 'pavilion_reservation.surgeon.full_name',
            sort: true,
        },
        {
            text: 'Intervención',
            dataField: 'intervention',
            sort: true,
            formatter: (cell, row) => {
                return (
                    <div className="text-center">
                        {row.pavilion_reservation.procedures.map(
                            (procedure, index) => {
                                return (
                                    <div
                                        className="badge bg-primary d-block"
                                        key={index}
                                    >
                                        {procedure.name}
                                    </div>
                                );
                            }
                        )}
                    </div>
                );
            },
        },
        // {
        //     text: 'Anestesista',
        //     dataField: 'anesthetist',
        //     sort: true,
        // },
        // {
        //     text: 'Arsenalero',
        //     dataField: 'arsenalero',
        //     sort: true,
        // },
        // {
        //     text: 'Enfermera',
        //     dataField: 'nurse',
        //     sort: true,
        // },
        // {
        //     text: 'Tens Pabellón',
        //     dataField: 'tens_pavilion',
        //     sort: true,
        // },
        // {
        //     text: 'Tens Anestesista',
        //     dataField: 'tens_anesthetist',
        //     sort: true,
        // },
        // {
        //     text: 'Hora Ingreso Pabellón',
        //     dataField: 'pavilion_entry_date',
        //     sort: true,
        // },
        // {
        //     text: 'Hora Inicio Anestesia',
        //     dataField: 'anesthesia_start_date',
        //     sort: true,
        // },
        // {
        //     text: 'Hora Inicio Cirugía',
        //     dataField: 'surgery_start_date',
        //     sort: true,
        // },
        // {
        //     text: 'Hora Término Cirugía',
        //     dataField: 'surgery_end_date',
        //     sort: true,
        // },
        // {
        //     text: 'Tiempo de Duración',
        //     dataField: 'duration_surgery',
        //     sort: true,
        // },
        // {
        //     text: 'Biopsia',
        //     dataField: 'is_biopsy',
        //     sort: true,
        // },
        // {
        //     text: 'Hora Ingreso Recuperación',
        //     dataField: 'recovery_entry_date',
        //     sort: true,
        // },
        // {
        //     text: 'Hora Ingreso Hospitalización',
        //     dataField: 'recovery_departure_date',
        //     sort: true,
        // },
        // {
        //     text: 'Traslado',
        //     dataField: 'transfer',
        //     sort: true,
        // },
        // {
        //     text: 'Complicaciones',
        //     dataField: 'complications',
        //     sort: true,
        // },
        // {
        //     text: 'Tipo de Anestesia',
        //     dataField: 'anesthesia_type',
        //     sort: true,
        // },
        // {
        //     text: 'Tipo de Cirugía',
        //     dataField: 'surgery_type',
        //     sort: true,
        // },
        // {
        //     text: 'Responsable Registro',
        //     dataField: 'record_responsible',
        //     sort: true,
        // },
        // {
        //     text: 'Cantidad Días Hospitalización',
        //     dataField: 'days_hospitalized',
        //     sort: true,
        // },
        {
            text: 'Dar de alta',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return (
                    <div className="row px-3" style={{ width: 'max-content' }}>
                        <div className="col-auto px-1">
                            {
                                !row.is_discharged ?
                                    <button
                                        onClick={() => discharger(row.id)}
                                        className="btn btn-danger btn-sm mx-2"
                                        title="Dar Alta"
                                    >
                                        <i className="mdi mdi-check" /> Dar de alta
                                    </button>
                                    :
                                    <span
                                        className="badge bg-success mx-2"
                                        title="Paciente dado de alta"
                                    >
                                        <i className="mdi mdi-check" /> Paciente dado de alta
                                    </span>

                            }
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Ver Eventos Adversos',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return (
                    <div className="row px-3" style={{ width: 'max-content' }}>
                        <div className="col-auto px-1">
                            <Link
                                to={ADMIN_ROUTES.POSTOPERATIVE_ADVERSE_EVENTS.path.replace(':postoperativeId', row.id)}
                                className="btn btn-primary btn-sm mx-2"
                                title="Ver Eventos Adversos"
                            >
                                <i className="mdi mdi-eye" /> Ver Eventos Adversos
                            </Link>
                        </div>
                    </div>
                );
            },
        },
        {
            text: 'Nuevo Evento Adverso',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                return row.is_discharged ? '' : (<ModalCreateEvent postoperativeId={row.id} onSuccess={getPostoperatives} />);
            }
        },
        {
            text: 'Acciones',
            dataField: '',
            sort: false,
            classes: 'nowrap-cell nowrap-cell-no-min align-top',
            headerClasses: 'nowrap-cell nowrap-cell-no-min',
            formatter: (cell, row) => {
                console.log('Acciones', row);
                return (
                    <div className="row px-3" style={{ width: 'max-content' }}>
                        <div className="col-auto px-1">
                            {row.pavilion_reservation.reservation_status === 'PATIENT_RECEIVED' ? (

                                <button
                                    onClick={() =>
                                        markPavilionReservationToConfirmation(
                                            row
                                        )
                                    }
                                    type=" button"
                                    className="waves-effect btn btn-primary btn-sm"
                                >
                                    <i className=" fa fa-save" /> Marcar Como Paciente Confirmado
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="waves-effect btn btn-primary btn-sm disabled"
                                >
                                    <i className="fa fa-save" />{' '}
                                    Marcar Como Paciente Confirmado
                                </button>
                            )}
                        </div>
                    </div>
                );
            },
        },
    ];

    return (
        <DefaultContainer
            title="Recuperación"
            breadcrumbItem="Planilla Pacientes"
            card
        >

            <DefaultToolBar

                left={<div className="mb-3">
                    <label htmlFor="type">Fecha</label>
                    <DatePicker
                        // autoComplete="off"
                        dateFormat="dd/MM/yyyy"
                        locale="es"
                        name="date"
                        id="date"
                        selected={date}
                        popperPlacement="right"
                        placeholderText="Seleccione Fecha"
                        onChange={(date) => setDate(date)}
                        className="form-control"
                        // showYearDropdown
                        yearDropdownItemNumber={100}
                        scrollableYearDropdown
                    />
                </div>}
                center={' '}
                right={
                    can('admin.postoperatives.view-is-discharged') && <div className="mb-3 right">
                        <label htmlFor="type">Filtrar por</label>
                        <select
                            className="form-control w-auto"
                            name="type"
                            id="type"
                            value={filterBy}
                            onChange={(e) => setFilterBy(e.target.value)}
                        >
                            <option value={FilterType.ALL}>Todos</option>
                            <option value={FilterType.DISCHARGED}>Dados de Alta</option>
                            <option value={FilterType.NOT_DISCHARGED}>No dados de Alta</option>
                        </select>
                    </div>
                }
            />

            <DefaultTable
                columns={columns}
                objects={filteredPostoperatives}
                tableLoaded={!loadingPostoperatives}
                pagination={true}
                order={false}
                search={true}
            />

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

export default Postoperative;
