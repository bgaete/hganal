import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormProcedure from './FormProcedure';
import { ProcedureContext } from '../../../../context/Admin/ProcedureContext';
import LazyLoading from '../../../../components/LazyLoading';
import useProcedures from '../../../../hooks/useProcedure';
import { is } from 'date-fns/locale';

const ModalEditProcedure = () => {
    const formId = 'procedures-edit-';
    const {
        loadingUpdateProcedureId,
        updateProcedureId,
        procedure,
        setProcedure,
        loadingDataEditProcedure,
        getDataEditProcedure,
        procedureCategories,
        procedureCombined,
    } = useProcedures();

    const defaultProcedure = {
        code: '',
        name: '',
        abbreviation: '',
        time_block: '',
        price_hospitalization_ambulatory: '',
        price_hospitalization_night_shared: '',
        price_hospitalization_night_individual: '',
        price_anesthetist: '',
        recommended_minimum_clinical_samples: '',
        is_default_biopsy: '',
        surgeries: [],
        is_visible: '',
    };

    const {
        showingModalProcedureEdit,
        hideModalProcedureEdit,
        procedureId,
        onSuccessProcedureEdit,
    } = useContext(ProcedureContext);

    useEffect(() => {
        if (procedureId) {
            edit();
        }
    }, [procedureId]);

    const edit = () => {
        getDataEditProcedure(procedureId);
    };

    const update = () => {
        updateProcedureId(
            procedure,
            procedureId,
            onSuccessProcedureEdit,
            handleClose
        );
    };

    const handleClose = () => {
        hideModalProcedureEdit();
    };

    const onExited = () => {
        setProcedure(defaultProcedure);
    };

    return (
        <DefaultModal
            title={`Editar ${procedure ? procedure.name : ''}`}
            show={showingModalProcedureEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateProcedureId ? (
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
            {loadingDataEditProcedure ? (
                <FormProcedure
                    data={procedure}
                    procedureCategories={procedureCategories}
                    procedureCombined={procedureCombined}
                    setData={setProcedure}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditProcedure;
