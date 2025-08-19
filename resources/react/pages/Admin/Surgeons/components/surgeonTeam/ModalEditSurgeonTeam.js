import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import FormSurgeonTeam from './FormSurgeonTeam';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import LazyLoading from '../../../../../components/LazyLoading';
import useSurgeonTeam from '../../../../../hooks/admin/useSurgeonTeam';

const ModalEditSurgeonTeam = () => {
    const formId = 'academic-backgrounds-edit-';
    const {
        loadingUpdateSurgeonTeamId,
        updateSurgeonTeamId,
        surgeonTeam,
        setSurgeonTeam,
        loadingSurgeonTeamId,
        setLoadingSurgeonTeamId,
        getSurgeonTeamId,
    } = useSurgeonTeam();

    const defaultData = {
        id_number: '',
        first_name: '',
        last_name: '',
        second_last_name: '',
        address: '',
        phone_code: '+56',
        role: '',
        surgeon_id: '',
    };

    const {
        showingModalSurgeonTeamEdit,
        hideModalSurgeonTeamEdit,
        surgeonTeamId,
        onSuccessSurgeonTeamEdit,
    } = useContext(SurgeonContext);

    useEffect(() => {
        if (surgeonTeamId) {
            edit();
        }
    }, [surgeonTeamId]);

    const edit = () => {
        getSurgeonTeamId(surgeonTeamId);
    };

    const update = () => {
        updateSurgeonTeamId(
            surgeonTeam,
            surgeonTeamId,
            onSuccessSurgeonTeamEdit,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalSurgeonTeamEdit();
        setSurgeonTeam(defaultData);
    };

    const onExited = () => {
        setSurgeonTeam(defaultData);
        setLoadingSurgeonTeamId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${surgeonTeam ? surgeonTeam.first_name : ''}`}
            show={showingModalSurgeonTeamEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateSurgeonTeamId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Actualizar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={update}
                    >
                        <i className=" fa fa-save" /> Actualizar
                    </button>
                )
            }
        >
            {loadingSurgeonTeamId ? (
                <FormSurgeonTeam
                    data={surgeonTeam}
                    setData={setSurgeonTeam}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditSurgeonTeam;
