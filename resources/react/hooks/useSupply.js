import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { getFormData } from '../helpers/globalUtils';
import { setInputError } from '../helpers/forms';
const useSupplies = () => {
    const defaultSupply = {
        id: '',
        code: '',
        description: '',
        quantity: '',
        price: '',
        is_active: true,
        created_at: '',
        updated_at: '',
    };

    const [loadingDataCreateSupply, setLoadingDataCreateSupply] =
        useState(false);
    const [loadingDataEditSupply, setLoadingDataEditSupply] = useState(false);
    const [loadingSupplies, setLoadingSupplies] = useState(false);
    const [supplies, setSupplies] = useState([]);
    const [loadingSupplyId, setLoadingSupplyId] = useState(false);
    const [loadingUpdateSupplyId, setLoadingUpdateSupplyId] = useState(false);
    const [loadingCreateSupply, setLoadingCreateSupply] = useState(false);
    const [supply, setSupply] = useState(defaultSupply);
    const [supplyCombined, setSupplyCombined] = useState([]);
    const [supplyCategories, setSupplyCategories] = useState([]);

    const getSupplies = async () => {
        setLoadingSupplies(true);
        fetch(ServiceAdmin.SUPPLY.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSupplies(data.data.supplies);
                }
                setLoadingSupplies(false);
            });
    };

    const setActive = async (active, id, dataState) => {
        fetch(ServiceAdmin.SUPPLY.ACTIVE, {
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
                    setSupplies(newArr);
                }
            });
    };

    const setDefaultBiopsia = async (is_default_biopsy, id, dataState) => {
        fetch(ServiceAdmin.SUPPLY.SET_DEFAULT_BIOPSY, {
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
                    setSupplies(newArr);
                }
            });
    };

    const getSupplyId = (supplyId) => {
        setLoadingSupplyId(true);

        fetch(ServiceAdmin.SUPPLY.SHOW.replace(':id', supplyId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSupply(data.data.supply);
                    setLoadingSupplyId(true);
                }
            });
    };

    const saveSupply = (
        supplyCreate,
        onSuccessSupplyCreate = null,
        handleClose = null
    ) => {
        let formData = getFormData(supplyCreate);
        setLoadingCreateSupply(true);
        fetch(ServiceAdmin.SUPPLY.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success') {
                    toastr.success('Día registrado correctamente.');
                    onSuccessSupplyCreate();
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
                        toastr.error(data.data.supply.message);
                    }
                }
                setLoadingCreateSupply(false);
            })
            .catch(() => {
                setLoadingCreateSupply(false);
            });
    };

    const getDataCreateSupply = (supplyId) => {
        setLoadingDataCreateSupply(true);

        fetch(ServiceAdmin.SUPPLY.CREATE.replace(':id', supplyId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    const optionCategories = [];
                    const optionSupplyCombined = [];
                    data.data.supply_categories.map((item) => {
                        optionCategories.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    setSupplyCategories(optionCategories);
                    data.data.supplies_combined.map((item) => {
                        optionSupplyCombined.push({
                            value: item.id,
                            label: item.name,
                        });
                    });
                    setSupplyCombined(optionSupplyCombined);
                    setLoadingDataCreateSupply(true);
                }
            });
    };
    const getDataEditSupply = (supplyId) => {
        setLoadingDataEditSupply(true);

        fetch(ServiceAdmin.SUPPLY.EDIT.replace(':id', supplyId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSupply(data.data.supply);
                    setLoadingDataEditSupply(true);
                }
            });
    };
    const destroySupply = (id, name = 'este registro') => {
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
            setLoadingSupplies(true);
            if (result.value) {
                fetch(ServiceAdmin.SUPPLY.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Calendario de dias libres eliminado correctamente.'
                            );
                            getSupplies().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el supplyistrador.'
                            );
                            getSupplies().then();
                        }
                    });
            }
        });
        setLoadingSupplies(false);
    };

    const updateSupplyId = (
        supplyUpdate,
        supplyId,
        onSuccessSupplyEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateSupplyId(true);

        let formData = getFormData(supplyUpdate);

        fetch(ServiceAdmin.SUPPLY.UPDATE.replace(':id', supplyId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_supply) => {
                if (_supply.status === 'success') {
                    toastr.success('Calendario de dias libres Actualizado.');
                    onSuccessSupplyEdit();
                    handleClose();
                }
                setLoadingUpdateSupplyId(false);
            });
    };

    return {
        supplies,
        supply,
        setSupply,
        loadingSupplyId,
        setLoadingSupplyId,
        getSupplies,
        getSupplyId,
        destroySupply,
        updateSupplyId,
        saveSupply,
        getDataCreateSupply,
        getDataEditSupply,
        setDefaultBiopsia,
        setActive,
        supplyCombined,
        supplyCategories,
        loadingDataCreateSupply,
        loadingDataEditSupply,
        loadingCreateSupply,
        setLoadingSupplies,
        loadingUpdateSupplyId,
        loadingSupplies,
        setSupplyCombined,
    };
};

export default useSupplies;
