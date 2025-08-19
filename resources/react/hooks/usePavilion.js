import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { getFormData } from '../helpers/globalUtils';
const usePavilion = () => {
    const defaultPavilion = {
        id: '',
        code: '',
        name: '',
        description: '',
    };

    const [loadingPavilions, setLoadingPavilions] = useState(false);
    const [pavilions, setPavilions] = useState([]);
    const [loadingPavilionId, setLoadingPavilionId] = useState(false);
    const [loadingUpdatePavilionId, setLoadingUpdatePavilionId] =
        useState(false);
    const [pavilion, setPavilion] = useState(defaultPavilion);

    const getPavilions = async () => {
        setLoadingPavilions(true);
        await fetch(ServiceAdmin.PAVILION.INDEX, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPavilions(data.data.pavilions);
                    setLoadingPavilions(false);
                }
            });
    };

    const getPavilionId = async (pavilionId) => {
        setLoadingPavilionId(true);
        await fetch(ServiceAdmin.PAVILION.SHOW.replace(':id', pavilionId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPavilion(data.data.pavilion);
                    setLoadingPavilionId(false);
                }
            });
    };

    const destroyPavilion = (id, name = 'este registro') => {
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
                fetch(ServiceAdmin.PAVILION.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success('Pabellón eliminado correctamente.');
                            getPavilions().then();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el pabellón.'
                            );
                            getPavilions().then();
                        }
                    });
            }
        });
    };

    const updatePavilionId = (
        pavilionUpdate,
        pavilionId,
        onSuccessPavilionEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdatePavilionId(true);

        let formData = getFormData(pavilionUpdate);

        fetch(ServiceAdmin.PAVILION.UPDATE.replace(':id', pavilionId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_pavilion) => {
                if (_pavilion.status === 'success') {
                    toastr.success('Pabellón Actualizado.');
                    onSuccessPavilionEdit();
                    handleClose();
                }
            });

        setLoadingUpdatePavilionId(false);
    };

    return {
        pavilions,
        pavilion,
        setPavilion,
        loadingPavilionId,
        setLoadingPavilionId,
        getPavilions,
        getPavilionId,
        updatePavilionId,
        destroyPavilion,
        loadingUpdatePavilionId,
        loadingPavilions,
    };
};

export default usePavilion;
