import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import FormSurgeonWorkExperience from './FormSurgeonWorkExperience';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import LazyLoading from '../../../../../components/LazyLoading';
import useWorkExperience from '../../../../../hooks/useWorkExperience';

const ModalEditWorkExperience = () => {
    const formId = 'work-experience-edit-';
    const {
        loadingUpdateWorkExperienceId,
        updateWorkExperienceId,
        workExperience,
        setWorkExperience,
        loadingWorkExperienceId,
        setLoadingWorkExperienceId,
        getWorkExperienceId,
    } = useWorkExperience();

    const defaultData = {
        job_title: '',
        start_date: '',
        end_date: '',
        attached: null,
        surgeon_id: '',
    };

    const {
        showingModalSurgeonWorkExperienceEdit,
        hideModalSurgeonWorkExperienceEdit,
        workExperienceId,
        onSuccessSurgeonWorkExperienceEdit,
    } = useContext(SurgeonContext);

    useEffect(() => {
        if (workExperienceId) {
            edit();
        }
    }, [workExperienceId]);

    const edit = () => {
        getWorkExperienceId(workExperienceId);
    };

    const update = () => {
        updateWorkExperienceId(
            workExperience,
            workExperienceId,
            onSuccessSurgeonWorkExperienceEdit,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalSurgeonWorkExperienceEdit();
        setWorkExperience(defaultData);
    };

    const onExited = () => {
        setWorkExperience(defaultData);
        setLoadingWorkExperienceId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${workExperience ? workExperience.first_name : ''}`}
            show={showingModalSurgeonWorkExperienceEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateWorkExperienceId ? (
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
            {loadingWorkExperienceId ? (
                <FormSurgeonWorkExperience
                    data={workExperience}
                    setData={setWorkExperience}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditWorkExperience;
