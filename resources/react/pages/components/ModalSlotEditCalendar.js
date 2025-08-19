import React, { useEffect, useState } from 'react';
import DefaultModal from '../../components/default/DefaultModal';
import { setCleanInputError } from '../../helpers/forms';
import moment from 'moment';
import { v4 as uuid } from 'uuid';
import usePavilionReservation from '../../hooks/usePavilionReservation';
import ModalEdit from '../Admin/PavilionRequest/steps/StepPavilionRequest/ModalEdit';
import useClinic from '../../hooks/useClinic';

const ModalSlotEditCalendar = ({
                                   showModalSlotEdit,
                                   eventSlotEdit,
                                   setEventSlotEdit,
                                   updateSlotCalendar,
                                   sending,
                                   setShowModalSlotEdit,
                                   pavilionSlotEdit,
                                   setPavilionSlotEdit,
                                   clinics,
                                   clinicId,
                               }) => {
    const [selectedClinicId, setSelectedClinicId] = useState(
        clinicId,
        console.log('selectedClinicId', clinicId)
    );
    const [pavilions, setPavilions] = useState([]);
    const [showModalEdit, setShowModalEdit] = useState(false);

    const { fetchPavilions, getPavilions } = useClinic();
    const {
        getPavilionReservationId,
        pavilionReservation,
        setPavilionReservation,
    } = usePavilionReservation();

    // ✅ NUEVO: Estado local para trackear el ID de la reserva
    const [reservationId, setReservationId] = useState(null);

    useEffect(() => {
        if (getPavilions) {
            getPavilions();
        }

        // ✅ CORREGIDO: Guardar el ID de la reserva
        const currentReservationId = eventSlotEdit?._def?.extendedProps?.reservation_id;
        if (currentReservationId) {
            setReservationId(currentReservationId);
            getPavilionReservationId(currentReservationId);
        }
    }, [eventSlotEdit]);

    useEffect(() => {
        const loadPavilions = async () => {
            if (selectedClinicId) {
                try {
                    const loadedPavilions = await fetchPavilions(selectedClinicId);
                    setPavilions(loadedPavilions || []);
                } catch (error) {
                    console.error('Error al cargar pabellones: ModalSlotEditCalendar ', error);
                    setPavilions([]);
                }
            } else {
                setPavilions([]);
            }
        };

        loadPavilions();
    }, [selectedClinicId, fetchPavilions]);

    useEffect(() => {
        console.log('pavilionSlotEdit', pavilionSlotEdit);
        if (pavilionSlotEdit?.clinic_id) {
            setSelectedClinicId(pavilionSlotEdit.clinic_id);
        }
    }, [pavilionSlotEdit]);

    const handleClinicChange = (e) => {
        setSelectedClinicId(e.target.value);
    };

    // ✅ AGREGADO: useEffect para debug del pavilionReservation
    useEffect(() => {
        console.log('📈 pavilionReservation changed:', {
            hasReservation: !!pavilionReservation,
            reservationId: pavilionReservation?.id,
            showModalEdit
        });
    }, [pavilionReservation, showModalEdit]);

    // ✅ CORREGIDO: Función que recarga la reserva
    const reloadReservation = () => {
        console.log('🔄 Recargando reserva con ID:', reservationId);
        if (reservationId) {
            getPavilionReservationId(reservationId);
        }
    };

    const runModalEdit = () => {
        console.log('🚀 runModalEdit called');
        console.log('📊 Current state:', {
            pavilionReservation: !!pavilionReservation,
            reservationId,
            showModalEdit
        });

        // ✅ CORREGIDO: Siempre recargar la reserva antes de abrir
        if (reservationId) {
            console.log('🔄 Reloading reservation...');
            getPavilionReservationId(reservationId);
        }

        setShowModalEdit(true);
        console.log('✅ Modal should open now');
    };

    const dataOnChange = (e) => {
        const dif = moment(eventSlotEdit._instance?.range?.end).diff(
            moment(eventSlotEdit._instance?.range?.start),
            'minutes'
        );
        setEventSlotEdit({
            ...eventSlotEdit,
            [e.target.name]: e.target.value,
            endStr: moment(e.target.value)
                .add(Math.abs(dif), 'minutes')
                .format('YYYY-MM-DDTHH:mm'),
        });
    };

    const handleClose = () => {
        setShowModalSlotEdit(false);
        setPavilionSlotEdit('');
        // ✅ CORREGIDO: No limpiar la reserva aquí
        // setPavilionReservation(null); // ← Comentado
    };

    const index = () => {
        // ✅ AGREGADO: Recargar la reserva después de editar
        reloadReservation();
        handleClose();
    };

    // ✅ AGREGADO: Función para manejar el cierre del modal de edición
    const handleEditModalClose = () => {
        setShowModalEdit(false);
        // ✅ CORREGIDO: Recargar la reserva en lugar de ponerla en null
        reloadReservation();
    };

    return (
        <>
            <DefaultModal
                title="Cambio reserva pabellón"
                show={showModalSlotEdit}
                handleClose={handleClose}
                centered
                actionButton={
                    sending ? (
                        <button
                            type="button"
                            className="waves-effect btn btn-primary btn-sm disabled"
                        >
                            <i className="bx bx-loader bx-spin align-middle" />{' '}
                            Guardar
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="waves-effect btn btn-primary btn-sm"
                            onClick={() => {
                                updateSlotCalendar(eventSlotEdit);
                            }}
                        >
                            <i className="fa fa-save" /> Guardar
                        </button>
                    )
                }
            >
                <div className="container">
                    <div className="row">
                        <div className="col-md-12 text-right mb-4">
                            <button
                                onClick={runModalEdit}
                                className="btn btn-link text-warning"
                                title="Editar"
                                // ✅ AGREGADO: Deshabilitar si no hay ID de reserva
                                disabled={!reservationId}
                            >
                                <i className="mdi mdi-pencil font-size-18 icon-zoom" />
                                Editar Reserva
                            </button>
                            {/* ✅ AGREGADO: Indicador de carga */}
                            {!pavilionReservation && reservationId && (
                                <small className="text-muted d-block">
                                    Cargando datos de reserva...
                                </small>
                            )}
                        </div>
                    </div>
                    <div className="mb-3 col-md-12">
                        <label htmlFor="clinic-select" className="form-label">
                            Seleccionar clínica:
                        </label>
                        <select
                            id="clinic-select"
                            className="form-select"
                            value={selectedClinicId || ''}
                            onChange={handleClinicChange}
                        >
                            <option value="">-- Seleccione una clínica --</option>
                            {clinics.map((clinic) => (
                                <option key={clinic.id} value={clinic.id}>
                                    {clinic.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="row mb-4">
                        {pavilions.map((pavilion) => {
                            const _class =
                                Number(pavilionSlotEdit ?? -1) === Number(pavilion.id)
                                    ? 'btn-primary'
                                    : 'btn-outline-primary';

                            return (
                                <div className="col-md-6 mb-3" key={uuid()}>
                                    <button
                                        className={`btn w-100 ${_class}`}
                                        onClick={() =>
                                            setPavilionSlotEdit(pavilion.id)
                                        }
                                    >
                                        <span className="bold">
                                            {pavilion.code}
                                        </span>{' '}
                                        - <span>{pavilion.name}</span>
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="mb-3">
                                <label
                                    htmlFor="startStr"
                                    className="form-label"
                                >
                                    Fecha/Hora de inicio
                                </label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    id="startStr"
                                    name="startStr"
                                    value={
                                        eventSlotEdit
                                            ? moment(eventSlotEdit.startStr).format('YYYY-MM-DDTHH:mm')
                                            : moment().format('YYYY-MM-DDTHH:mm')
                                    }
                                    onChange={dataOnChange}
                                    onFocus={setCleanInputError}
                                    placeholder="Inicio de la reserva"
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="mb-3">
                                <label
                                    htmlFor="endStr"
                                    className="form-label"
                                >
                                    Fecha/Hora de término
                                </label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    disabled={true}
                                    value={
                                        eventSlotEdit
                                            ? moment(eventSlotEdit.endStr).format('YYYY-MM-DDTHH:mm')
                                            : moment().format('YYYY-MM-DDTHH:mm')
                                    }
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>
                </div>
            </DefaultModal>

            {/* ✅ CORREGIDO: Renderizar siempre que showModalEdit sea true */}
            {showModalEdit ? (
                <ModalEdit
                    pavilionReservation={pavilionReservation}
                    setPavilionReservation={setPavilionReservation}
                    index={index}
                    show={showModalEdit}
                    handleClose={handleEditModalClose}
                />
            ) : null}
        </>
    );
};

export default ModalSlotEditCalendar;
