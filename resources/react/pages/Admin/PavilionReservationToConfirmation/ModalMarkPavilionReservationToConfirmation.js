import React, { useContext, useEffect, useState } from 'react';
import DefaultModal from '../../../components/default/DefaultModal';
import LazyLoading from '../../../components/LazyLoading';
import { setCleanInputError, setInputError } from '../../../helpers/forms';
import DatePicker from 'react-datepicker';
import usePavilionReservationToConfirmation from '../../../hooks/usePavilionReservationToConfirmation';
import SweetAlert from 'sweetalert2';
import moment from 'moment';
import FormCreatePatientRoster from './Confirmation/FormCreatePatientRoster';
import {
    ServicePavilionBudget,
    ServicePavilionReservation,
} from '../../../services/Service';
import Select from 'react-select';
import usePrices from '../../../hooks/usePrices';
import useSurgeons from '../../../hooks/useSurgeons';

const ModalMarkPavilionReservationToConfirmation = ({
    pavilionReservation,
    index,
    show,
    handleClose,
}) => {
    const { prices, getCalculePrice } = usePrices();
    const { surgeons, getSurgeons } = useSurgeons();

    useEffect(() => {
        getSurgeons();
    }, []);

    const {
        updatePavilionReservationToConfirmationId,
        loadingUpdatePavilionReservationToConfirmationId,
        getProcedures,
        procedures,
    } = usePavilionReservationToConfirmation();

    const [
        pavilionReservationToConfirmation,
        setPavilionReservationToConfirmation,
    ] = useState({
        id: pavilionReservation.id,
        procedures: pavilionReservation.procedures,
        prices: pavilionReservation.price,
        date: moment(
            pavilionReservation.start_date ?? pavilionReservation.start_date
        ).format('YYYY-MM-DD'),
        start_date: moment(
            pavilionReservation.start_date ?? pavilionReservation.start_date
        ).format('HH:mm'),
        end_date: moment(
            pavilionReservation.end_date ?? pavilionReservation.end_date
        ).format('HH:mm'),
        pavilion_id: pavilionReservation.pavilion_id,
        pavilion_name: pavilionReservation.pavilion.name,

        surgeon_id: pavilionReservation.surgeon_id,

        // new fields
        arsenalero: '', // arsenalero
        nurse: '', // enfermera
        tens_pavilion: '', // tens pabellón
        tens_anesthetist: '', // tens anestesista
        pavilion_entry_date: '', // hora ingreso pabellón
        anesthesia_start_date: '', // hora inicio anestesia
        surgery_start_date: '', // hora inicio cirugía
        surgery_end_date: '', // hora término cirugía
        duration_surgery: 1, // tiempo de duración
        is_biopsy: 0, // biopsia
        recovery_entry_date: '', // hora ingreso recuperación
        recovery_departure_date: '', // Hora Ingreso Hospitalización
        transfer: '', // traslado
        complications: '', // complicaciones
        anesthesia_type: '', // tipo de anestesia
        surgery_type: '', //tipo de cirugía
        record_responsible: '', // responsable registro
        days_hospitalized: 0, // cantidad días hospitalización

    });

    useEffect(() => {
        getProcedures();
    }, []);

    useEffect(() => {
        if (prices) {
            setPavilionReservationToConfirmation({
                ...pavilionReservationToConfirmation,
                ['prices']: prices,
                ['total']: prices.totals.total,
            });
        }
    }, [prices]);

    const dateOnChange = (date) => {
        setPavilionReservationToConfirmation({
            ...pavilionReservationToConfirmation,
            date: date,
        });
    };

    const pavilionReservationToConfirmationOnChange = (e) => {
        setPavilionReservationToConfirmation({
            ...pavilionReservationToConfirmation,
            [e.target.name]: e.target.value,
        });
    };

    const calculateProcedures = async (ids) => {
        const rawResponse = await fetch(
            ServicePavilionReservation.VERIFICATION.CALCULATE_TIME_BOX,
            {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ procedures_ids: ids }),
            }
        );
        const content = await rawResponse.json();

        return content.data.procedures;
    };

    const handleChangeProcedures = async (selectedOption) => {
        let procedureIds = selectedOption.map((item) => {
            return item.value;
        });
        let procedures = await calculateProcedures(procedureIds);

        procedureIds = procedures.map((item) => {
            return item.id;
        });
        let dateStart = moment(
            pavilionReservationToConfirmation.date +
            ' ' +
            pavilionReservationToConfirmation.start_date
        );
        let dateEnd = moment(
            pavilionReservationToConfirmation.date +
            ' ' +
            pavilionReservationToConfirmation.end_date
        );

        let duration = moment.duration(dateEnd.diff(dateStart));
        let totalMinutes = duration.asMinutes();
        let minutes = totalMinutes % 60;
        let hours = (totalMinutes - minutes) / 60;
        let timeSurgeon = hours + ':' + minutes;

        getCalculePrice({
            procedures_ids: procedureIds,
            require_anesthesia: pavilionReservation.require_anesthetist_staff,
            room_type: pavilionReservation.room_type,
            day_hospitalized: pavilionReservation.hospitalized_days,
            clinical_samples_quantity:
                pavilionReservation.clinical_samples_quantity,
            time_surgeon: timeSurgeon,
        });

        setPavilionReservationToConfirmation({
            ...pavilionReservationToConfirmation,
            ['procedures']: procedures,
        });
    };

    const mapProcedures = (procedures) => {
        procedures = procedures.map((item) => {
            return { value: item.id, label: item.name };
        });

        return procedures;
    };

    const update = () => {
        if (pavilionReservationToConfirmation.procedures.length === 0) {
            SweetAlert.fire({
                title: 'Atención',
                text: 'Seleccione al menos un procedimiento',
                icon: 'warning',
                confirmButtonText: 'Ok',
            });
            return;
        } else {
            SweetAlert.fire({
                title: '¿Estas seguro?',
                html:
                    'Desea marcar la solicitud #' +
                    pavilionReservationToConfirmation.id +
                    ' como cirugía realizada.',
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
                    updatePavilionReservationToConfirmationId(
                        pavilionReservationToConfirmation,
                        index,
                        handleClose
                    );
                }
            });
        }
    };

    return (
        <DefaultModal
            title={`Confirmar cirugía realizada solicitud #${pavilionReservation.id}`}
            show={show}
            handleClose={handleClose}
            size={'lg'}
            cancelButtonText="Salir"
            actionButton={
                loadingUpdatePavilionReservationToConfirmationId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={update}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            {pavilionReservation ? (
                <>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="mb-3">
                                <label
                                    htmlFor="address"
                                    className="form-label"
                                >
                                    Pabellón
                                </label>
                                <input
                                    type="text"
                                    disabled
                                    value={
                                        pavilionReservationToConfirmation.pavilion_name
                                    }
                                    className="form-control"
                                    onChange={
                                        pavilionReservationToConfirmationOnChange
                                    }
                                    name={'pavilion_name'}
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="mb-3">
                                <label
                                    htmlFor="address"
                                    className="form-label"
                                >
                                    Fecha cirugía
                                </label>
                                <DatePicker
                                    autoComplete="off"
                                    maxDate={new Date()}
                                    dateFormat="dd/MM/yyyy"
                                    locale="es"
                                    name="birthdate"
                                    id="birthdate"
                                    selected={
                                        pavilionReservationToConfirmation.date
                                            ? new Date(
                                                String(
                                                    pavilionReservationToConfirmation.date
                                                ).length > 11
                                                    ? pavilionReservationToConfirmation.date
                                                    : pavilionReservationToConfirmation.date +
                                                    'T00:00:00'
                                            )
                                            : ''
                                    }
                                    popperPlacement="right"
                                    placeholderText="Fecha de nacimiento del paciente"
                                    onChange={dateOnChange}
                                    className="form-control"
                                    onFocus={setCleanInputError}
                                    showYearDropdown
                                    yearDropdownItemNumber={100}
                                    scrollableYearDropdown
                                />
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="mb-3">
                                <label
                                    htmlFor="address"
                                    className="form-label"
                                >
                                    Hora de inicio real
                                </label>
                                <input
                                    type="time"
                                    value={
                                        pavilionReservationToConfirmation.start_date
                                    }
                                    className="form-control"
                                    onChange={
                                        pavilionReservationToConfirmationOnChange
                                    }
                                    name={'start_date'}
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="mb-3">
                                <label
                                    htmlFor="address"
                                    className="form-label"
                                >
                                    Hora de termino real
                                </label>
                                <input
                                    type="time"
                                    value={
                                        pavilionReservationToConfirmation.end_date
                                    }
                                    className="form-control"
                                    onChange={
                                        pavilionReservationToConfirmationOnChange
                                    }
                                    name={'end_date'}
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <Select
                                value={mapProcedures(
                                    pavilionReservationToConfirmation.procedures
                                )}
                                options={procedures}
                                name="surgeries"
                                onChange={handleChangeProcedures}
                                isMulti
                                className="basic-multi-select"
                                classNamePrefix="select"
                            />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-12 mt-2">
                            <label
                                htmlFor="surgeon_id"
                                className="form-label"
                            >
                                Cirujano
                            </label>

                            <select
                                className="form-select"
                                id="surgeon_id"
                                name="surgeon_id"
                                selected={pavilionReservationToConfirmation.surgeon_id}
                                onChange={(e) => {
                                    setPavilionReservationToConfirmation({
                                        ...pavilionReservationToConfirmation,
                                        surgeon_id: e.target.value,
                                    });
                                }}

                            >
                                {
                                    surgeons.map((item) => {
                                        return (
                                            <option value={item.id}>
                                                {item.first_name} {item.last_name}
                                            </option>
                                        );
                                    })
                                }

                            </select>

                        </div>
                    </div>

                    <hr />

                    <FormCreatePatientRoster
                        data={pavilionReservationToConfirmation}
                        setData={setPavilionReservationToConfirmation}
                    />

                </>
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalMarkPavilionReservationToConfirmation;
