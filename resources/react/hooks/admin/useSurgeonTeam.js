import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../../helpers/forms';
import moment from 'moment';
import { getFormData } from '../../helpers/globalUtils';
const useSurgeonTeam = () => {
    const defaultSurgeonTeam = {
        id_number: '',
        first_name: '',
        last_name: '',
        second_last_name: '',
        address: '',
        phone_code: '+56',
        role: '',
        surgeon_id: '',
    };

    const [loadingSurgeonTeams, setLoadingSurgeonTeams] = useState(false);
    const [surgeonTeams, setSurgeonTeams] = useState([]);
    const [loadingSurgeonTeamId, setLoadingSurgeonTeamId] = useState(false);
    const [loadingUpdateSurgeonTeamId, setLoadingUpdateSurgeonTeamId] =
        useState(false);
    const [surgeonTeam, setSurgeonTeam] = useState(defaultSurgeonTeam);

    const saveSurgeonTeam = (
        data,
        onSuccessSurgeonTeamCreate = null,
        handleClose = null
    ) => {
        setLoadingSurgeonTeamId(true);
        let formData = getFormData(data);

        fetch(ServiceAdmin.SURGEON_TEAM.STORE, {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSurgeonTeam(data.data.surgeonTeam);
                    setLoadingSurgeonTeamId(false);
                    onSuccessSurgeonTeamCreate();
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

    const getSurgeonTeams = async (surgeon_id) => {
        setLoadingSurgeonTeams(true);
        fetch(
            ServiceAdmin.SURGEON_TEAM.INDEX.replace(':surgeonId', surgeon_id),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSurgeonTeams(data.data.surgeonTeams);
                    setLoadingSurgeonTeams(false);
                }
            });
    };

    const getSurgeonTeamId = (surgeonTeamId) => {
        setLoadingSurgeonTeamId(true);

        fetch(ServiceAdmin.SURGEON_TEAM.SHOW.replace(':id', surgeonTeamId), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setSurgeonTeam(data.data.surgeonTeam);
                    setLoadingSurgeonTeamId(true);
                }
            });

        setLoadingSurgeonTeamId(false);
    };

    const destroySurgeonTeam = (
        id,
        name = 'este registro',
        getAllSurgeonTeams = null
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
                fetch(ServiceAdmin.SURGEON_TEAM.DESTROY.replace(':id', id), {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                })
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Antecedente académico eliminado correctamente.'
                            );
                            getAllSurgeonTeams();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el antecedente académico.'
                            );
                            getAllSurgeonTeams();
                        }
                    });
            }
        });
    };

    const updateSurgeonTeamId = (
        surgeonTeamUpdate,
        surgeonTeamId,
        onSuccessSurgeonTeamEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdateSurgeonTeamId(true);

        let formData = getFormData(surgeonTeamUpdate);

        fetch(ServiceAdmin.SURGEON_TEAM.UPDATE.replace(':id', surgeonTeamId), {
            method: 'POST',
            body: formData,
        })
            .then((response) => response.json())
            .then((_surgeonTeam) => {
                if (_surgeonTeam.status === 'success') {
                    toastr.success('Antecedente académico Actualizado.');
                    onSuccessSurgeonTeamEdit();
                    handleClose();
                }
                if (
                    _surgeonTeam.status === 'validate' ||
                    _surgeonTeam.status === 'fields_validation'
                ) {
                    for (const error in _surgeonTeam.data) {
                        setInputError(error, _surgeonTeam.data[error][0]);
                    }
                }
            });

        setLoadingUpdateSurgeonTeamId(false);
    };

    return {
        surgeonTeams,
        surgeonTeam,
        setSurgeonTeam,
        loadingSurgeonTeamId,
        setLoadingSurgeonTeamId,
        getSurgeonTeams,
        getSurgeonTeamId,
        destroySurgeonTeam,
        updateSurgeonTeamId,
        saveSurgeonTeam,
        loadingUpdateSurgeonTeamId,
        loadingSurgeonTeams,
    };
};

export default useSurgeonTeam;
