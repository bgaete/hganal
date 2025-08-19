import React, { useContext, useEffect, useState } from 'react';
import DefaultContainer from '../../../components/default/DefaultContainer';
import DefaultTable from '../../../components/default/DefaultTable';
import DefaultToolBar from '../../../components/default/DefaultToolBar';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import { ServicePatientRoster } from '../../../services/Service';
import { AuthContext } from '../../../context/AuthContext';
import { button } from 'react-bootstrap-sweetalert/dist/styles/SweetAlertStyles';

const List = () => {

    const { auth } = useContext(AuthContext);

    const [date, setDate] = useState(new Date());
    const [patientRosters, setPatientRosters] = useState([]);
    const [loadingPatientRosters, setLoadingPatientRosters] = useState(false);

    const can = (permission) =>
        !!(auth.permissions || []).find((element) => element === permission);

    useEffect(() => {
        getPatientRosters();
    }, [date]);



    const getPatientRosters = () => {
        setLoadingPatientRosters(true);
        fetch(ServicePavilionReservationRequest.INDEX.replace(':date', moment(date).format('YYYY-MM-DD')), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
        })
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                if (data.status === 'success') {
                    setPatientRosters(data.data.patient_rosters);
                }
            }).finally(() => {
                setLoadingPatientRosters(false);
            });
    };

    const exportExcel = () => {
        window.open(
            `${ServicePavilionReservationRequest.EXPORT_EXCEL.replace(':date', moment(date).format('YYYY-MM-DD'))}`,
            '_blank'
        );
    }

    const exportPDF = () => {
        window.open(
            `${ServicePavilionReservationRequest.EXPORT_PDF.replace(':date', moment(date).format('YYYY-MM-DD'))}`,
            '_blank'
        );
    }



    return (
        <DefaultContainer
            title="Planilla de Presupuestos"
            breadcrumbItem="Listado de presupuestos de pacientes"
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
                center={<>  </>}
                right={
                    <div className="row justify-content-end pt-4">
                        <div className="col-auto px-1">
                            {can('admin.patient-roster.export-excel') ? (
                                <button
                                    className="btn btn-success btn-sm"
                                    onClick={exportExcel}
                                >
                                    <i className="fa fa-file-excel" /> Descargar
                                </button>
                            ) : (
                                <button
                                    className="btn btn-success btn-sm"
                                    disabled={false}
                                    onClick={exportExcel}
                                >
                                    <i className="fa fa-file-excel" /> Descargar
                                </button>
                            )}

                        </div>
                        <div className="col-auto px-1">

                            {can('admin.patient-roster.export-pdf') ? (
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={exportPDF}
                                >
                                    <i className="fa fa-file-pdf" /> Descargar
                                </button>
                            ) : (
                                <button
                                    className="btn btn-danger btn-sm"
                                    disabled={false}
                                    onClick={exportPDF}
                                >
                                    <i className="fa fa-file-pdf" /> Descargar
                                </button>
                            )}
                        </div>
                    </div>
                }

            />

            <DefaultTable
                columns={columns}
                objects={patientRosters}
                tableLoaded={!loadingPatientRosters}
                pagination={true}
                order={false}
                search={true}
            />
        </DefaultContainer>
    );
};

export default List;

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
                    {
                        row.pavilion_reservation.procedures.map((procedure, index) => {
                            console.log(procedure);
                            return (
                                <div className="badge bg-primary d-block" key={index}>
                                    {procedure.name}
                                </div>
                            );
                        })
                    }
                </div>
            );
        }
    },
    {
        text: 'Anestesista',
        dataField: 'anesthetist',
        sort: true,
    },

    //blue
    {
        text: 'Arsenalero',
        dataField: 'arsenalero',
        sort: true,
    },
    {
        text: 'Enfermera',
        dataField: 'nurse',
        sort: true,
    },
    {
        text: 'Tens Pabellón',
        dataField: 'tens_pavilion',
        sort: true,
    },
    {
        text: 'Tens Anestesista',
        dataField: 'tens_anesthetist',
        sort: true,
    },
    {
        text: 'Hora Ingreso Pabellón',
        dataField: 'pavilion_entry_date',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {moment(cell).format('DD/MM/YYYY HH:mm')}
                </div>
            );
        },
    },
    {
        text: 'Hora Inicio Anestesia',
        dataField: 'anesthesia_start_date',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {moment(cell).format('DD/MM/YYYY HH:mm')}
                </div>
            );
        },
    },
    {
        text: 'Hora Inicio Cirugía',
        dataField: 'surgery_start_date',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {moment(cell).format('DD/MM/YYYY HH:mm')}
                </div>
            );
        },
    },
    {
        text: 'Hora Término Cirugía',
        dataField: 'surgery_end_date',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {moment(cell).format('DD/MM/YYYY HH:mm')}
                </div>
            );
        },
    },
    {
        text: 'Tiempo de Duración',
        dataField: 'duration_surgery',
        sort: true,
    },
    {
        text: 'Biopsia',
        dataField: 'is_biopsy',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {cell ? 'SI' : 'NO'}
                </div>
            );
        }
    },
    {
        text: 'Hora Ingreso Recuperación',
        dataField: 'recovery_entry_date',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {moment(cell).format('DD/MM/YYYY HH:mm')}
                </div>
            );
        },
    },
    {
        text: 'Hora Ingreso Hospitalización',
        dataField: 'recovery_departure_date',
        sort: true,
        formatter: (cell, row) => {
            return (
                <div className="text-center">
                    {moment(cell).format('DD/MM/YYYY HH:mm')}
                </div>
            );
        },
    },
    {
        text: 'Traslado',
        dataField: 'transfer',
        sort: true,
    },
    {
        text: 'Complicaciones',
        dataField: 'complications',
        sort: true,
    },
    {
        text: 'Tipo de Anestesia',
        dataField: 'anesthesia_type',
        sort: true,
    },
    {
        text: 'Tipo de Cirugía',
        dataField: 'surgery_type',
        sort: true,
    },
    {
        text: 'Responsable Registro',
        dataField: 'record_responsible',
        sort: true,
    },
    {
        text: 'Cant. Días Hospitalización',
        dataField: 'days_hospitalized',
        sort: true,
    },
];
