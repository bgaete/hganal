import React, { useEffect, useState } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import LazyLoading from '../../../../../components/LazyLoading';
import useClinicalSamples from '../../../../../hooks/useClinicalSample';
import toastr from 'toastr';
import TableResumePrice from '../../../PavilionReservationRequest/components/TableResumePrice';
import { ServiceAdmin } from '../../../../../services/Service';
import useFetch from '../../../../../hooks/helpers/useFetch';
import moment from 'moment';
import { Accordion, Tab, Tabs } from 'react-bootstrap';
import ToggleBox from '../../../../../components/ToggleBox';
import useProceduresPavilions from '../../../../../hooks/useProceduresPavilions';
import SupplyItem from '../../../../../components/SupplyItem';
import useSupply from '../../../../../hooks/useSupply';
import PatientEditForm from './PatientEditForm';

const ModalEdit = ({
    pavilionReservation,
    setPavilionReservation,
    index,
    show,
    handleClose,
}) => {
    const { supplies, getSupplies } = useSupply();

    useEffect(() => {
        getSupplies();
    }, []);

    const getRangeTimeBockSurgeon = (procedures = null) => {
        let selectProcedures = pavilionReservation.procedures; // ✅ Use pavilionReservation.procedures
        if (procedures) {
            selectProcedures = procedures;
        }

        const times = selectProcedures.map((procedure) => procedure.time_block);
        const sum = times.reduce(
            (acc, time) => acc.add(moment.duration(time)),
            moment.duration()
        );

        const totalHours = sum.asHours();
        let startOffset = totalHours > 10 ? 6 : 2;

        let startHour = Math.max(totalHours - startOffset, 1); // mínimo 1h
        let endHour = totalHours + 5;

        const arrayHours = [];

        for (let i = startHour; i <= endHour; i += 0.5) {
            const hour = Math.floor(i);
            const minutes = i % 1 !== 0 ? '30' : '00';
            const hourStr = hour < 10 ? '0' + hour : hour;
            arrayHours.push(`${hourStr}:${minutes}`);
        }

        // Formatear duración total como HH:mm
        const totalFormatted = moment.utc(sum.asMilliseconds()).format('HH:mm');

        // Solo establecer si aún no está seleccionado
        if (!selectedOtherInfo.time_surgeon) { // ✅ Use selectedOtherInfo state
            const defaultTime = arrayHours.includes(totalFormatted)
                ? totalFormatted
                : arrayHours[0]; // fallback

            setSelectedOtherInfo({
                ...selectedOtherInfo, // ✅ Use selectedOtherInfo state
                ['time_surgeon']: defaultTime,
            });
        }

        return arrayHours;
    };

    const isSelectedProcedure = (id) => {
        return !!pavilionReservation.procedures.find((s) => s.id === id);
    };

    const setSelectedProcedures = async (id) => {
        const _maxAllowed = 5;
        let selections = pavilionReservation.procedures;

        const procedure = procedures.find((s) => s.id === id);

        const newTotals = [];

        if (isSelectedProcedure(procedure.id)) {
            const filtered = pavilionReservation.procedures.filter(
                (s) => s.id !== id
            );
            selections = [...filtered.sort((a, b) => a.id - b.id)];
        } else {
            if (pavilionReservation.procedures.length < _maxAllowed) {
                let newList = [...pavilionReservation.procedures, procedure];
                let ids = [];
                newList.forEach((item) => ids.push(item.id));
                newList = await calculateTimeBoxes(ids);
                selections = [...newList.sort((a, b) => a.id - b.id)];
            } else {
                toastr.warning(
                    `No puede agregar más de ${_maxAllowed} procedimientos.`
                );
            }
        }
        setPavilionReservation({
            ...pavilionReservation,
            procedures: selections,
        });
    };

    const incrementQuantity = (supply) => {
        // Buscar si el insumo ya está en selectedSupplies
        const existingSupply = pavilionReservation.supplies?.find(
            (s) => s.id === supply.id
        );

        if (existingSupply) {
            // Si el insumo ya está en selectedSupplies, incrementar la cantidad
            // if (existingSupply.quantity < supply.stock) {
            // setSelectedSupplies(
            //     selectedSupplies.map((s) =>
            //         s.id === supply.id ? { ...s, quantity: s.quantity + 1 } : s
            //     )
            // );

            let newSupplies = [...pavilionReservation.supplies];
            let index = newSupplies.findIndex((s) => s.id === supply.id);
            newSupplies[index].quantity = newSupplies[index].quantity + 1;
            setPavilionReservation({
                ...pavilionReservation,
                supplies: newSupplies,
            });

            // } else {
            //     toastr.error('No hay más stock disponible para este insumo.');
            // }
        } else {
            setPavilionReservation({
                ...pavilionReservation,
                supplies: [
                    ...(pavilionReservation.supplies ?? []),
                    {
                        ...supply,
                        quantity: 1,
                    },
                ],
            });
        }
    };

    const decrementQuantity = (supply) => {
        const existingSupply = pavilionReservation.supplies?.find(
            (s) => s.id === supply.id
        );

        if (existingSupply) {
            if (existingSupply.quantity > 1) {
                let newSupplies = [...pavilionReservation.supplies];
                let index = newSupplies.findIndex((s) => s.id === supply.id);
                newSupplies[index].quantity = newSupplies[index].quantity - 1;
                setPavilionReservation({
                    ...pavilionReservation,
                    supplies: newSupplies,
                });
            } else {
                setPavilionReservation({
                    ...pavilionReservation,
                    supplies: pavilionReservation.supplies.filter(
                        (s) => s.id !== supply.id
                    ),
                });
            }
        } else {
            toastr.warning('No hay más ítems de este insumo para remover.');
        }
    };

    const calculateTimeBoxes = async (ids) => {
        const rawResponse = await fetch(
            ServiceAdmin.PAVILION_RESERVATION_REQUEST.VERIFICATION
                .CALCULATE_TIME_BOX,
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

    const otherInfoDefault = {
        require_anesthetist_staff: 0,
        time_surgeon: '01:00',
        latex_allergy: 0,
        is_hospitalized: 0,
        hospitalized_days: 0,
        is_biopsia: 0,
        clinical_samples_quantity: 0,
        room_type: '',
        other_allergies: '',
        other_observations: '',
        surgical_instruments: '',
        special_clinical_supplies_equipment: '',
    };
    const { getClinicalSamples, clinicalSamples } = useClinicalSamples();
    const { doFetch, response, loading, exception } = useFetch();

    const { procedures, proceduresCategories } = useProceduresPavilions();

    const [searchTerm, setSearchTerm] = useState('');
    const [otherInfo, setOtherInfo] = useState(otherInfoDefault);
    const [sending, setSending] = useState(false);
    const [selectedOtherInfo, setSelectedOtherInfo] =
        useState(otherInfoDefault);

    useEffect(() => {
        getClinicalSamples(pavilionReservation.procedures);
        let otherInfoPavilionReservation = {
            id: pavilionReservation.id,
            require_anesthetist_staff:
                pavilionReservation.require_anesthetist_staff,
            time_surgeon: pavilionReservation.time_surgeon,
            latex_allergy: pavilionReservation.latex_allergy,
            is_hospitalized: pavilionReservation.is_hospitalized,
            hospitalized_days: pavilionReservation.hospitalized_days,
            is_biopsia:
                pavilionReservation.clinical_samples_quantity > 0 ? 1 : 0,
            clinical_samples_quantity:
                pavilionReservation.clinical_samples_quantity,
            room_type: pavilionReservation.room_type,
            other_allergies: pavilionReservation.other_allergies,
            other_observations: pavilionReservation.other_observations,
            surgical_instruments: pavilionReservation.surgical_instruments,
            special_clinical_supplies_equipment:
                pavilionReservation.special_clinical_supplies_equipment,
            price: pavilionReservation.price,
            total: pavilionReservation.price?.totals?.total,
        };

        setOtherInfo(otherInfoPavilionReservation);
    }, [pavilionReservation]);

    const filterProcedures = (procedures) => {
        return procedures.filter(
            (procedure) =>
                procedure.name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                (procedure.code &&
                    procedure.code
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()))
        );
    };

    const getFilteredCategories = () => {
        let categories = [];

        proceduresCategories.forEach((category) => {
            const filteredProcedures = filterProcedures(
                procedures.filter(
                    (procedure) =>
                        procedure.procedure_category_id === category.id
                )
            );

            if (filteredProcedures.length > 0) {
                categories.push({
                    ...category,
                    procedures: filteredProcedures,
                });
            }
        });

        return categories;
    };

    const filterSupplies = (supplies) => {
        return supplies
            .filter((s) => s.is_active)
            .filter(
                (supply) =>
                    supply.code
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    (supply.description &&
                        supply.description
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()))
            );
    };

    useEffect(() => {

        if(clinicalSamples > 0){
            otherInfo.is_biopsia = 1;
        }

        if (otherInfo.is_biopsia == 0) {
            otherInfo.clinical_samples_quantity = 0;
        } else if (otherInfo.clinical_samples_quantity == 0) {
            otherInfo.clinical_samples_quantity =
                clinicalSamples == 0 ? 1 : clinicalSamples;
        }
        if (
            pavilionReservation.procedures.find(
                (item) => item.price_hospitalization_ambulatory == null
            )
        ) {
            toastr.warning(
                'Al menos un procedimiento requiere hospitalización'
            );
            if (otherInfo.is_hospitalized == 0) {
                otherInfo.is_hospitalized = 1;
                otherInfo.hospitalized_days = 1;
                otherInfo.room_type = 'SHARED';
            } else if (
                otherInfo.hospitalized_days == 0 &&
                otherInfo.is_hospitalized == 1
            ) {
                otherInfo.is_hospitalized = 1;
                otherInfo.room_type = 'SHARED';
                otherInfo.hospitalized_days = 1;
            }
        } else if (otherInfo.is_hospitalized == 0) {
            otherInfo.hospitalized_days = 0;
            otherInfo.room_type = '';
        } else if (
            otherInfo.hospitalized_days == 0 &&
            otherInfo.is_hospitalized == 1
        ) {
            otherInfo.room_type = 'INDIVIDUAL';
            otherInfo.hospitalized_days = 1;
        }
        setSelectedOtherInfo(otherInfo);
    }, [otherInfo, pavilionReservation.procedures, clinicalSamples]);

    const otherInfoOnChange = (e) => {
        if (e.target.name === 'is_biopsia') {
            if (e.target.value == 0 && clinicalSamples > 0) {
                toastr.error(`No se puede desactivar la biopsia, ya que tiene un minimo de ${clinicalSamples} muestras clínicas`);
                return;
            }
        }

        if(e.target.name === 'clinical_samples_quantity'){
            if(e.target.value < clinicalSamples){
                toastr.error(`La cantidad mínima de muestras clínicas es ${clinicalSamples}`);
                return;
            }
        }

        setOtherInfo({
            ...otherInfo,
            [e.target.name]: e.target.value,
        });
    };

    const update = () => {
        selectedOtherInfo.total = selectedOtherInfo.price.totals.total;
        selectedOtherInfo.procedures = pavilionReservation.procedures;
        selectedOtherInfo.supplies = pavilionReservation.supplies;
        selectedOtherInfo.patient = pavilionReservation.patient;
        setSending(true);
        doFetch(
            {
                url: `${ServiceAdmin.PAVILION_RESERVATION.UPDATE}`,
                method: 'post',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(selectedOtherInfo),
            },
            {
                onSuccess: (response) => {
                    setSending(false);
                    index();
                    handleClose();
                    toastr.success(response.message);
                },
                onError: (response) => {
                    setSending(false);
                    toastr.error(response.message);
                },
            }
        );
    };

    return (
        <DefaultModal
            title={`Editar de solicitud #${pavilionReservation.id}`}
            show={show}
            handleClose={handleClose}
            size={'lg'}
            cancelButtonText="Salir"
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
                <div className="row">
                    <Tabs defaultActiveKey="information" id="uncontrolled-tab">

                        <Tab eventKey="information" title="Información">
                            <div className="col-md-12 mt-3">
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="require_anesthetist_staff"
                                                className="form-label"
                                            >
                                                Requiere anestesista de staff
                                            </label>
                                            <select
                                                className="form-control form-select"
                                                id="require_anesthetist_staff"
                                                name="require_anesthetist_staff"
                                                value={
                                                    otherInfo.require_anesthetist_staff
                                                }
                                                onChange={otherInfoOnChange}
                                                placeholder="Requiere anestesista de staff"
                                            >
                                                <option value="0">NO</option>
                                                <option value="1">SI</option>
                                            </select>
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="is_biopsia"
                                                className="form-label"
                                            >
                                                Requiere Biopsia
                                            </label>
                                            <select
                                                className="form-control form-select"
                                                id="is_biopsia"
                                                name="is_biopsia"
                                                value={otherInfo.is_biopsia}
                                                onChange={otherInfoOnChange}
                                                placeholder="Requiere Bipsia"
                                            >
                                                <option value="0">NO</option>
                                                <option value="1">SI</option>
                                            </select>
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                    {otherInfo.is_biopsia == 1 ? (
                                        <>
                                            <div className="col-md-4">
                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="clinical_samples_quantity"
                                                        className="form-label"
                                                    >
                                                        Cantidad de muestras
                                                    </label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="clinical_samples_quantity"
                                                        name="clinical_samples_quantity"
                                                        value={
                                                            otherInfo.clinical_samples_quantity
                                                        }
                                                        onChange={
                                                            otherInfoOnChange
                                                        }
                                                        placeholder="Cantidad de muestras"
                                                    />
                                                    <div className="invalid-feedback" />
                                                </div>
                                            </div>
                                        </>
                                    ) : null}
                                </div>

                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="is_hospitalized"
                                                className="form-label"
                                            >
                                                Requiere Hospitalización
                                            </label>
                                            <select
                                                className="form-control form-select"
                                                id="is_hospitalized"
                                                name="is_hospitalized"
                                                value={
                                                    otherInfo.is_hospitalized
                                                }
                                                onChange={otherInfoOnChange}
                                                placeholder="Requiere Hospitalización"
                                            >
                                                <option value="0">NO</option>
                                                <option value="1">SI</option>
                                            </select>
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                    {otherInfo.is_hospitalized == 1 ? (
                                        <>
                                            <div className="col-md-4">
                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="hospitalized_days"
                                                        className="form-label"
                                                    >
                                                        Noches de
                                                        Hospitalización
                                                    </label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="hospitalized_days"
                                                        name="hospitalized_days"
                                                        value={
                                                            otherInfo.hospitalized_days
                                                        }
                                                        onChange={
                                                            otherInfoOnChange
                                                        }
                                                        placeholder="Cantidad de Noches de Hospitalización"
                                                    />
                                                    <div className="invalid-feedback" />
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="room_type"
                                                        className="form-label"
                                                    >
                                                        Tipo de Habitación
                                                    </label>
                                                    <select
                                                        className="form-control form-select"
                                                        required
                                                        id="room_type"
                                                        name="room_type"
                                                        value={
                                                            otherInfo.room_type
                                                        }
                                                        onChange={
                                                            otherInfoOnChange
                                                        }
                                                        placeholder="Requiere Hospitalización"
                                                    >
                                                        <option value="INDIVIDUAL">
                                                            Individual
                                                        </option>
                                                        <option value="SHARED">
                                                            Compartida
                                                        </option>
                                                    </select>
                                                    <div className="invalid-feedback" />
                                                </div>
                                            </div>
                                        </>
                                    ) : null}
                                </div>

                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="latex_allergy"
                                                className="form-label"
                                            >
                                                Alergia al Látex
                                            </label>
                                            <select
                                                className="form-control form-select"
                                                id="latex_allergy"
                                                name="latex_allergy"
                                                value={otherInfo.latex_allergy}
                                                onChange={otherInfoOnChange}
                                                placeholder="Alergia al Látex"
                                            >
                                                <option value="0">NO</option>
                                                <option value="1">SI</option>
                                            </select>
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="other_allergies"
                                                className="form-label"
                                            >
                                                Otras Alergias
                                            </label>
                                            <textarea
                                                className="form-control"
                                                id="other_allergies"
                                                name="other_allergies"
                                                value={
                                                    otherInfo.other_allergies
                                                }
                                                onChange={otherInfoOnChange}
                                                placeholder="Alergias del paciente"
                                                rows={3}
                                                style={{ resize: 'none' }}
                                            />
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                </div>
                                {/*<div className="row">*/}
                                {/*    <div className="col-md-12">*/}
                                {/*        <div className="mb-3">*/}
                                {/*            <label*/}
                                {/*                htmlFor="surgical_instruments"*/}
                                {/*                className="form-label"*/}
                                {/*            >*/}
                                {/*                Requerimiento específico de instrumental quirúrgico solicitado a la clinica*/}
                                {/*            </label>*/}
                                {/*            <textarea*/}
                                {/*                className="form-control"*/}
                                {/*                id="surgical_instruments"*/}
                                {/*                name="surgical_instruments"*/}
                                {/*                value={otherInfo.surgical_instruments}*/}
                                {/*                onChange={otherInfoOnChange}*/}
                                {/*                placeholder="Requerimiento específico de instrumental quirúrgico solicitado a la clinica"*/}
                                {/*                rows={3}*/}
                                {/*                style={{ resize: 'none' }}*/}
                                {/*            />*/}
                                {/*            <div className="invalid-feedback" />*/}
                                {/*        </div>*/}
                                {/*    </div>*/}
                                {/*</div>*/}
                                {/*<div className="row">*/}
                                {/*    <div className="col-md-12">*/}
                                {/*        <div className="mb-3">*/}
                                {/*            <label*/}
                                {/*                htmlFor="special_clinical_supplies_equipment"*/}
                                {/*                className="form-label"*/}
                                {/*            >*/}
                                {/*                Requerimientos Especiales de Insumos Clínicos*/}
                                {/*                y/o Equipos*/}
                                {/*            </label>*/}
                                {/*            <textarea*/}
                                {/*                className="form-control"*/}
                                {/*                id="special_clinical_supplies_equipment"*/}
                                {/*                name="special_clinical_supplies_equipment"*/}
                                {/*                value={*/}
                                {/*                    otherInfo.special_clinical_supplies_equipment*/}
                                {/*                }*/}
                                {/*                onChange={otherInfoOnChange}*/}
                                {/*                placeholder="Requerimientos Especiales de Insumos Clínicos y/o Equipos"*/}
                                {/*                rows={3}*/}
                                {/*                style={{ resize: 'none' }}*/}
                                {/*            />*/}
                                {/*            <div className="invalid-feedback" />*/}
                                {/*        </div>*/}
                                {/*    </div>*/}
                                {/*</div>*/}

                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="other_observations"
                                                className="form-label"
                                            >
                                                Otras Observaciones
                                            </label>
                                            <textarea
                                                className="form-control"
                                                id="other_observations"
                                                name="other_observations"
                                                value={
                                                    otherInfo.other_observations
                                                }
                                                onChange={otherInfoOnChange}
                                                placeholder="Otras Observaciones"
                                                rows={3}
                                                style={{ resize: 'none' }}
                                            />
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Tab>

                        <Tab eventKey="procedure" title="Procedimientos">
                            <div className="col-md-12  mt-3">
                                <div className="row">
                                    <div className="col-md-4">
                                        <div className="mb-3">
                                            <label
                                                htmlFor="hour_surgeon"
                                                className="form-label"
                                            >
                                                Tiempo requerido para el
                                                procedimiento
                                            </label>
                                            <select
                                                className="form-control form-select"
                                                id="time_surgeon"
                                                name="time_surgeon"
                                                value={otherInfo.time_surgeon}
                                                onChange={otherInfoOnChange}
                                                placeholder="Requiere anestesista de staff"
                                            >
                                                {getRangeTimeBockSurgeon().map(
                                                    (time) => {
                                                        return (
                                                            <option
                                                                key={time}
                                                                value={time}
                                                            >
                                                                {time}
                                                            </option>
                                                        );
                                                    }
                                                )}
                                            </select>
                                            <div className="invalid-feedback" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Buscar por nombre o código ISO"
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="col-md-6 text-end">
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => setSearchTerm('')}
                                        >
                                            Limpiar búsqueda
                                        </button>
                                    </div>
                                </div>
                                <Accordion
                                    className={'pavilion-schedule-scroll-box'}
                                    style={{
                                        maxHeight: 'calc(100vh - 650px)',
                                    }}
                                >
                                    {proceduresCategories && procedures
                                        ? getFilteredCategories().map(
                                              (proceduresCategory, index) => {
                                                  const _procedures =
                                                      filterProcedures(
                                                          procedures.filter(
                                                              (s) =>
                                                                  s.procedure_category_id ==
                                                                  proceduresCategory.id
                                                          )
                                                      );

                                                  return (
                                                      <Accordion.Item
                                                          eventKey={`proceduresCategory${index}`}
                                                          key={`proceduresCategory${index}`}
                                                      >
                                                          <Accordion.Header>
                                                              <span className="text-uppercase">
                                                                  {
                                                                      proceduresCategory.name
                                                                  }
                                                              </span>
                                                          </Accordion.Header>
                                                          <Accordion.Body>
                                                              <div className="row pt-2">
                                                                  {_procedures.map(
                                                                      (
                                                                          procedure,
                                                                          index
                                                                      ) => {
                                                                          return (
                                                                              <ToggleBox
                                                                                  key={`procedure${index}`}
                                                                                  onClick={() =>
                                                                                      setSelectedProcedures(
                                                                                          procedure.id
                                                                                      )
                                                                                  }
                                                                                  title={
                                                                                      procedure.iso
                                                                                  }
                                                                                  name={
                                                                                      procedure.name
                                                                                  }
                                                                                  timeBlock={
                                                                                      procedure.time_block
                                                                                  }
                                                                                  isSelected={isSelectedProcedure(
                                                                                      procedure.id
                                                                                  )}
                                                                              />
                                                                          );
                                                                      }
                                                                  )}
                                                              </div>
                                                          </Accordion.Body>
                                                      </Accordion.Item>
                                                  );
                                              }
                                          )
                                        : null}
                                </Accordion>
                            </div>
                        </Tab>

                        <Tab eventKey="supplies" title="Insumos">
                            <div className="col-md-12 pavilion-schedule-scroll-box mt-4">
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Buscar por nombre o código ISO"
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="col-md-6 text-end">
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => setSearchTerm('')}
                                        >
                                            Limpiar búsqueda
                                        </button>
                                    </div>
                                </div>
                                <div className={'row'}>
                                    {supplies
                                        ? filterSupplies(supplies).map(
                                              (supply, index) => (
                                                  <SupplyItem
                                                      key={`supply${index}`}
                                                      isBudget={true}
                                                      supply={supply}
                                                      selectedSupplies={
                                                          pavilionReservation.supplies ??
                                                          []
                                                      }
                                                      incrementQuantity={
                                                          incrementQuantity
                                                      }
                                                      decrementQuantity={
                                                          decrementQuantity
                                                      }
                                                  />
                                              )
                                          )
                                        : null}
                                </div>
                            </div>
                        </Tab>

                        <Tab eventKey="patient" title="Paciente">
                            <PatientEditForm
                                patient={pavilionReservation.patient}
                                setPatient={(updatedPatient) =>
                                    setPavilionReservation({ ...pavilionReservation, patient: updatedPatient })
                                }
                            />
                        </Tab>
                    </Tabs>

                    <div className="col-12 mt-4">
                        <TableResumePrice
                            style={{ position: 'sticky', bottom: '0px' }}
                            selectedOtherInfo={selectedOtherInfo}
                            selectedProcedures={pavilionReservation.procedures}
                            selected={pavilionReservation.procedures}
                            selectedSupplies={pavilionReservation.supplies}
                        />
                    </div>
                </div>
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEdit;
