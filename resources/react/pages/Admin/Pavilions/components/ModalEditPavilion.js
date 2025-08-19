import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import { PavilionContext } from '../../../../context/Admin/PavilionContext';
import LazyLoading from '../../../../components/LazyLoading';
import usePavilions from '../../../../hooks/usePavilion';
import FormPavilion from './FormPavilion';


const ModalEditPavilion = () => {
    const formId = 'pavilions-edit-';
    const {
        loadingUpdatePavilionId,
        updatePavilionId,
        pavilion,
        setPavilion,
        loadingPavilionId,
        setLoadingPavilionId,
        getPavilionId,
    } = usePavilions();
    
    const defaultPavilion = {
        name: '',
        code: '',
        description: '',
        clinic_id: ''
    };

    const {
        showingModalPavilionEdit,
        hideModalPavilionEdit,
        pavilionId,
        onSuccessPavilionEdit,
    } = useContext(PavilionContext);

    useEffect(() => {
        if (pavilionId) {
            getPavilionId(pavilionId);
        }
    }, [pavilionId]);

    const edit = () => {
        getPavilionId(pavilionId); 
    };

    const update = () => {
        updatePavilionId(pavilion, pavilionId, onSuccessPavilionEdit, handleClose);
    };

    const handleClose = () => {
        hideModalPavilionEdit();
        setPavilion(defaultPavilion);
    };

    const onExited = () => {
        setPavilion(defaultPavilion);
        setLoadingPavilionId(false);
    };

    return (
        <DefaultModal
            title={`Editar ${pavilion ? pavilion.name : ''}`}
            show={showingModalPavilionEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdatePavilionId ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Actualizar
                    </button>
                ) : (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm"
                        onClick={update}
                    >
                        <i className="fa fa-save" /> Actualizar
                    </button>
                )
            }
        >
            {!loadingPavilionId ? (
                <FormPavilion
                    data={pavilion}
                    setData={setPavilion}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditPavilion;

