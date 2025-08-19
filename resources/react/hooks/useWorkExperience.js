import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import { getFormData } from '../helpers/globalUtils';
const useWorkExperience = () => {
    const defaultWorkExperience = {
        institution: '',
        title: 'RUT',
        start_date: '',
        end_date: '',
        attached: '',
        surgeon_id: false,
    };

    const [loadingWorkExperiences, setLoadingWorkExperiences] = useState(false);
    const [workExperiences, setWorkExperiences] = useState([]);
    const [loadingWorkExperienceId, setLoadingWorkExperienceId] =
        useState(false);
    const [loadingUpdateWorkExperienceId, setLoadingUpdateWorkExperienceId] =
        useState(false);
    const [workExperience, setWorkExperience] = useState(defaultWorkExperience);

    const saveWorkExperience = (
        data,
        onSuccessSurgeonWorkExperienceCreate = null,
        handleClose = null
    ) => {
        setLoadingWorkExperienceId(true);
        let formData = getFormData(data);

        fetch(ServiceAdmin.WORK_EXPERIENCE.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setWorkExperience(data.data.workExperience);
                    setLoadingWorkExperienceId(false);
                    onSuccessSurgeonWorkExperienceCreate();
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

    const getWorkExperiences = async (surgeon_id) => {
        setLoadingWorkExperiences(true);
        fetch(
            ServiceAdmin.WORK_EXPERIENCE.INDEX.replace(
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
                    setWorkExperiences(data.data.workExperiences);
                    setLoadingWorkExperiences(false);
                }
            });
    };

    const getWorkExperienceId = (workExperienceId) => {
        setLoadingWorkExperienceId(true);

        fetch(
            ServiceAdmin.WORK_EXPERIENCE.SHOW.replace(':id', workExperienceId),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setWorkExperience(data.data.workExperience);
                    setLoadingWorkExperienceId(true);
                }
            });

        setLoadingWorkExperienceId(false);
    };

    const destroyWorkExperience = (
        id,
        name = 'este registro',
        getAllWorkExperiences = null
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
                fetch(ServiceAdmin.WORK_EXPERIENCE.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Antecedente laboral eliminado correctamente.'
                            );
                            getAllWorkExperiences();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el antecedente laboral.'
                            );
                            getAllWorkExperiences();
                        }
                    });
            }
        });
    };

    const updateWorkExperienceId = (
        workExperienceUpdate,
        workExperienceId,
        onSuccessWorkExperienceEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateWorkExperienceId(true);

        let formData = getFormData(workExperienceUpdate);

        fetch(
            ServiceAdmin.WORK_EXPERIENCE.UPDATE.replace(
                ':id',
                workExperienceId
            ),
            {
                method: 'POST',
                body: formData,
            }
        )
            .then((response) => response.json())
            .then((_workExperience) => {
                if (_workExperience.status === 'success') {
                    toastr.success('Antecedente laboral Actualizado.');
                    onSuccessWorkExperienceEdit();
                    handleClose();
                }
            });

        setLoadingUpdateWorkExperienceId(false);
    };

    return {
        workExperiences,
        workExperience,
        setWorkExperience,
        loadingWorkExperienceId,
        setLoadingWorkExperienceId,
        getWorkExperiences,
        getWorkExperienceId,
        destroyWorkExperience,
        updateWorkExperienceId,
        saveWorkExperience,
        loadingUpdateWorkExperienceId,
        loadingWorkExperiences,
    };
};

export default useWorkExperience;
