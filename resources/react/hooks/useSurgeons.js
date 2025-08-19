import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import moment from 'moment';
import { getFormData } from '../helpers/globalUtils';
import { setInputError } from '../helpers/forms';
const useSurgeons = () => {
    const defaultSurgeon = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        is_block: false,
        email: '',
        address: '',
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: '',
        photo: null,
    };

    const [loadingSurgeons, setLoadingSurgeons] = useState(false);
    const [surgeons, setSurgeons] = useState([]);
    const [loadingSurgeonId, setLoadingSurgeonId] = useState(false);
    const [loadingUpdateSurgeonId, setLoadingUpdateSurgeonId] = useState(false);
    const [surgeon, setSurgeon] = useState(defaultSurgeon);

    const [loadingSurgeonIntervention, setLoadingSurgeonIntervention] =
        useState(false);
    const [
        loadingUpdateSurgeonIntervention,
        setLoadingUpdateSurgeonIntervention,
    ] = useState(false);
    const [surgeonIntervention, setSurgeonIntervention] = useState(null);

    const getSurgeons = async () => {
        setLoadingSurgeons(true);
        fetch(ServiceAdmin.SURGEONS.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSurgeons(data.data.surgeons);
                    setLoadingSurgeons(false);
                }
            });
    };

    const getSurgeonId = (surgeonId) => {
        setLoadingSurgeonId(true);

        fetch(ServiceAdmin.SURGEONS.SHOW.replace(':id', surgeonId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSurgeon(data.data.surgeon);
                    setLoadingSurgeonId(true);
                }
            });

        setLoadingSurgeonId(false);
    };
    const setDefaultStaffAnesthetist = async (active, id, dataState) => {
        fetch(ServiceAdmin.SURGEONS.STAFF_ANESTHETIST, {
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
                    newArr[index].is_staff_anesthetist = active;
                    setSurgeons(newArr);
                }
                if (
                    data.status === 'validate' ||
                    data.status === 'fields_validation'
                ) {
                    for (const error in data.data) {
                        setInputError(error, data.data[error][0]);
                    }
                }
            });
    };

    const getIntervention = (surgeonId) => {
        setLoadingSurgeonIntervention(true);

        fetch(
            ServiceAdmin.SURGEONS.INTERVENTIONS.replace(
                ':surgeon_id',
                surgeonId
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSurgeonIntervention(data.data.surgeon_intervention);
                    setLoadingSurgeonIntervention(true);
                }
            });

        setLoadingSurgeonIntervention(false);
    };

    const destroySurgeon = (id, name = 'este registro') => {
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
            if (result.value) {
                fetch(ServiceAdmin.SURGEONS.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success('Cirujano eliminado correctamente.');
                            getSurgeons().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el cirujano.'
                            );
                            getSurgeons().then();
                        }
                    });
            }
        });
    };

    const updateSurgeonId = (
        surgeonUpdate,
        surgeonId,
        onSuccessSurgeonEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateSurgeonId(true);

        let formData = getFormData(surgeonUpdate);
        fetch(ServiceAdmin.SURGEONS.UPDATE.replace(':id', surgeonId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_surgeon) => {
                if (_surgeon.status === 'success') {
                    toastr.success('Cirujano Actualizado.');
                    onSuccessSurgeonEdit();
                    handleClose();
                }
                if (
                    _surgeon.status === 'validate' ||
                    _surgeon.status === 'fields_validation'
                ) {
                    for (const error in _surgeon.data) {
                        setInputError(error, _surgeon.data[error][0]);
                    }
                }
            });

        setLoadingUpdateSurgeonId(false);
    };

    return {
        surgeons,
        surgeon,
        setSurgeon,
        loadingSurgeonId,
        setLoadingSurgeonId,
        getIntervention,
        getSurgeons,
        getSurgeonId,
        destroySurgeon,
        updateSurgeonId,
        loadingUpdateSurgeonId,
        loadingSurgeonIntervention,
        loadingUpdateSurgeonIntervention,
        surgeonIntervention,
        loadingSurgeons,
        setLoadingSurgeons,
        setDefaultStaffAnesthetist,
    };
};

export default useSurgeons;
