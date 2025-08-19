import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import moment from 'moment';
import { getFormData } from '../helpers/globalUtils';
const useAcademicBackground = () => {
    const defaultAcademicBackground = {
        institution: '',
        title: 'RUT',
        start_date: '',
        end_date: '',
        attached: '',
        surgeon_id: false,
    };

    const [loadingAcademicBackgrounds, setLoadingAcademicBackgrounds] =
        useState(false);
    const [academicBackgrounds, setAcademicBackgrounds] = useState([]);
    const [loadingAcademicBackgroundId, setLoadingAcademicBackgroundId] =
        useState(false);
    const [
        loadingUpdateAcademicBackgroundId,
        setLoadingUpdateAcademicBackgroundId,
    ] = useState(false);
    const [academicBackground, setAcademicBackground] = useState(
        defaultAcademicBackground
    );

    const saveAcademicBackground = (
        data,
        onSuccessSurgeonAcademicBackgroundCreate = null,
        handleClose = null
    ) => {
        setLoadingAcademicBackgroundId(true);
        let formData = getFormData(data);

        fetch(ServiceAdmin.ACADEMIC_BACKGROUND.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAcademicBackground(data.data.academicBackground);
                    setLoadingAcademicBackgroundId(false);
                    onSuccessSurgeonAcademicBackgroundCreate();
                    handleClose();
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

    const getAcademicBackgrounds = async (surgeon_id) => {
        setLoadingAcademicBackgrounds(true);
        fetch(
            ServiceAdmin.ACADEMIC_BACKGROUND.INDEX.replace(
                ':surgeonId',
                surgeon_id
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAcademicBackgrounds(data.data.academicBackgrounds);
                    setLoadingAcademicBackgrounds(false);
                }
            });
    };

    const getAcademicBackgroundId = (academicBackgroundId) => {
        setLoadingAcademicBackgroundId(true);

        fetch(
            ServiceAdmin.ACADEMIC_BACKGROUND.SHOW.replace(
                ':id',
                academicBackgroundId
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setAcademicBackground(data.data.academicBackground);
                    setLoadingAcademicBackgroundId(true);
                }
            });

        setLoadingAcademicBackgroundId(false);
    };

    const destroyAcademicBackground = (
        id,
        name = 'este registro',
        getAllAcademicBackgrounds = null
    ) => {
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
                fetch(
                    ServiceAdmin.ACADEMIC_BACKGROUND.DESTROY.replace(':id', id),
                    {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                    }
                )
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Antecedente académico eliminado correctamente.'
                            );
                            getAllAcademicBackgrounds();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el antecedente académico.'
                            );
                            getAllAcademicBackgrounds();
                        }
                    });
            }
        });
    };

    const updateAcademicBackgroundId = (
        academicBackgroundUpdate,
        academicBackgroundId,
        onSuccessAcademicBackgroundEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateAcademicBackgroundId(true);

        let formData = getFormData(academicBackgroundUpdate);

        fetch(
            ServiceAdmin.ACADEMIC_BACKGROUND.UPDATE.replace(
                ':id',
                academicBackgroundId
            ),
            {
                method: 'POST',
                body: formData,
            }
        )
            .then((response) => response.json())
            .then((_academicBackground) => {
                if (_academicBackground.status === 'success') {
                    toastr.success('Antecedente académico Actualizado.');
                    onSuccessAcademicBackgroundEdit();
                    handleClose();
                }
            });

        setLoadingUpdateAcademicBackgroundId(false);
    };

    return {
        academicBackgrounds,
        academicBackground,
        setAcademicBackground,
        loadingAcademicBackgroundId,
        setLoadingAcademicBackgroundId,
        getAcademicBackgrounds,
        getAcademicBackgroundId,
        destroyAcademicBackground,
        updateAcademicBackgroundId,
        saveAcademicBackground,
        loadingUpdateAcademicBackgroundId,
        loadingAcademicBackgrounds,
    };
};

export default useAcademicBackground;
