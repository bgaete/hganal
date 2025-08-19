import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { getFormData } from '../helpers/globalUtils';
import { setInputError } from '../helpers/forms';
const useProcedures = () => {
    const defaultProcedure = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        phone_code: '+56',
        phone: '',
    };

    const [loadingDataCreateProcedure, setLoadingDataCreateProcedure] =
        useState(false);
    const [loadingDataEditProcedure, setLoadingDataEditProcedure] =
        useState(false);
    const [loadingProcedures, setLoadingProcedures] = useState(false);
    const [procedures, setProcedures] = useState([]);
    const [loadingProcedureId, setLoadingProcedureId] = useState(false);
    const [loadingUpdateProcedureId, setLoadingUpdateProcedureId] =
        useState(false);
    const [loadingCreateProcedure, setLoadingCreateProcedure] = useState(false);
    const [procedure, setProcedure] = useState(defaultProcedure);
    const [procedureCombined, setProcedureCombined] = useState([]);
    const [procedureCategories, setProcedureCategories] = useState([]);

    const getProcedures = async () => {
        setLoadingProcedures(true);
        fetch(ServiceAdmin.PROCEDURE.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setProcedures(data.data.procedures);
                }
                setLoadingProcedures(false);
            });
    };

    const setActive = async (active, id, dataState) => {
        fetch(ServiceAdmin.PROCEDURE.ACTIVE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ active: active, id: id }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    toastr.success(data.message);
                    const index = dataState.findIndex((item) => item.id === id);
                    let newArr = [...dataState];
                    newArr[index].is_active = active;
                    setProcedures(newArr);
                }
            });
    };

    const setDefaultBiopsia = async (is_default_biopsy, id, dataState) => {
        fetch(ServiceAdmin.PROCEDURE.SET_DEFAULT_BIOPSY, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                is_default_biopsy: is_default_biopsy,
                id: id,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    toastr.success(data.message);
                    const index = dataState.findIndex((item) => item.id === id);
                    let newArr = [...dataState];
                    newArr[index].is_default_biopsy = active;
                    setProcedures(newArr);
                }
            });
    };

    const getProcedureId = (procedureId) => {
        setLoadingProcedureId(true);

        fetch(ServiceAdmin.PROCEDURE.SHOW.replace(':id', procedureId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setProcedure(data.data.procedure);
                    setLoadingProcedureId(true);
                }
            });
    };

    const saveProcedure = (
        procedureCreate,
        onSuccessProcedureCreate = null,
        handleClose = null
    ) => {
        let formData = getFormData(procedureCreate);
        setLoadingCreateProcedure(true);
        fetch(ServiceAdmin.PROCEDURE.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success') {
                    toastr.success('Día registrado correctamente.');
                    onSuccessProcedureCreate();
                    handleClose();
                } else {
                    if (
                        data.status === 'validate' ||
                        data.status === 'fields_validation'
                    ) {
                        for (const error in data.data) {
                            setInputError(error, data.data[error][0]);
                        }
                    } else {
                        toastr.error(data.data.procedure.message);
                    }
                }
                setLoadingCreateProcedure(false);
            })
            .catch(() => {
                setLoadingCreateProcedure(false);
            });
    };

    const getDataCreateProcedure = (procedureId) => {
        setLoadingDataCreateProcedure(true);

        fetch(ServiceAdmin.PROCEDURE.CREATE.replace(':id', procedureId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    const optionCategories = [];
                    const optionProcedureCombined = [];
                    data.data.procedure_categories.map((item) => {
                        optionCategories.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    setProcedureCategories(optionCategories);
                    data.data.procedures_combined.map((item) => {
                        optionProcedureCombined.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    setProcedureCombined(optionProcedureCombined);
                    setLoadingDataCreateProcedure(true);
                }
            });
    };
    const getDataEditProcedure = (procedureId) => {
        setLoadingDataEditProcedure(true);

        fetch(ServiceAdmin.PROCEDURE.EDIT.replace(':id', procedureId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    data.data.procedure.procedure_category_id = {
                        value: data.data.procedure.procedure_category_id,
                        label: data.data.procedure.procedure_category.name,
                    };

                    let optionProcedureCombinedSelected = [];
                    data.data.procedure.surgeries.map((item) => {
                        optionProcedureCombinedSelected.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    data.data.procedure.surgeries =
                        optionProcedureCombinedSelected;
                    setProcedure(data.data.procedure);

                    const optionCategories = [];
                    const optionProcedureCombined = [];
                    data.data.procedure_categories.map((item) => {
                        optionCategories.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    setProcedureCategories(optionCategories);
                    data.data.procedures_combined.map((item) => {
                        optionProcedureCombined.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    setProcedureCombined(optionProcedureCombined);
                    setLoadingDataEditProcedure(true);
                }
            });
    };
    const destroyProcedure = (id, name = 'este registro') => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                'Si eliminas <b>' +
                name +
                '</b>, la información será irrecuperable.',
            icon: 'warning',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            setLoadingProcedures(true);
            if (result.value) {
                fetch(ServiceAdmin.PROCEDURE.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Calendario de dias libres eliminado correctamente.'
                            );
                            getProcedures().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el procedureistrador.'
                            );
                            getProcedures().then();
                        }
                    });
            }
        });
        setLoadingProcedures(false);
    };

    const updateProcedureId = (
        procedureUpdate,
        procedureId,
        onSuccessProcedureEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateProcedureId(true);

        let formData = getFormData(procedureUpdate);

        fetch(ServiceAdmin.PROCEDURE.UPDATE.replace(':id', procedureId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_procedure) => {
                if (_procedure.status === 'success') {
                    toastr.success('Calendario de dias libres Actualizado.');
                    onSuccessProcedureEdit();
                    handleClose();
                }
                setLoadingUpdateProcedureId(false);
            });
    };

    return {
        procedures,
        procedure,
        setProcedure,
        loadingProcedureId,
        setLoadingProcedureId,
        getProcedures,
        getProcedureId,
        destroyProcedure,
        updateProcedureId,
        saveProcedure,
        getDataCreateProcedure,
        getDataEditProcedure,
        setDefaultBiopsia,
        setActive,
        procedureCombined,
        procedureCategories,
        loadingDataCreateProcedure,
        loadingDataEditProcedure,
        loadingCreateProcedure,
        setLoadingProcedures,
        loadingUpdateProcedureId,
        loadingProcedures,
        setProcedureCombined,
    };
};

export default useProcedures;
