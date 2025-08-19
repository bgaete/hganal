import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import FormSurgeonAcademicBackground from './FormSurgeonAcademicBackground';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import LazyLoading from '../../../../../components/LazyLoading';
import useAcademicBackground from '../../../../../hooks/useAcademicBackground';

const ModalEditAcademicBackground = () => {
    const formId = 'academic-backgrounds-edit-';
    const {
        loadingUpdateAcademicBackgroundId,
        updateAcademicBackgroundId,
        academicBackground,
        setAcademicBackground,
        loadingAcademicBackgroundId,
        setLoadingAcademicBackgroundId,
        getAcademicBackgroundId,
    } = useAcademicBackground();

    const defaultData = {
        institution: '',
        title: '',
        start_date: '',
        end_date: '',
        attached: null,
        surgeon_id: '',
    };

    const {
        showingModalSurgeonAcademicBackgroundEdit,
        hideModalSurgeonAcademicBackgroundEdit,
        academicBackgroundId,
        onSuccessSurgeonAcademicBackgroundEdit,
    } = useContext(SurgeonContext);

    useEffect(() => {
        if (academicBackgroundId) {
            edit();
        }
    }, [academicBackgroundId]);

    const edit = () => {
        getAcademicBackgroundId(academicBackgroundId);
    };

    const update = () => {
        updateAcademicBackgroundId(
            academicBackground,
            academicBackgroundId,
            onSuccessSurgeonAcademicBackgroundEdit,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalSurgeonAcademicBackgroundEdit();
        setAcademicBackground(defaultData);
    };

    const onExited = () => {
        setAcademicBackground(defaultData);
        setLoadingAcademicBackgroundId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${
                academicBackground ? academicBackground.title : ''
            }`}
            show={showingModalSurgeonAcademicBackgroundEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateAcademicBackgroundId ? (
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
            {loadingAcademicBackgroundId ? (
                <FormSurgeonAcademicBackground
                    data={academicBackground}
                    setData={setAcademicBackground}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditAcademicBackground;
