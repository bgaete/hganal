import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormProcedure from './FormProcedure';
import { ProcedureContext } from '../../../../context/Admin/ProcedureContext';
import useProcedures from '../../../../hooks/useProcedure';

const ModalCreateProcedure = () => {
    const formId = 'procedures-create-';

    const {
        showingModalProcedureCreate,
        hideModalProcedureCreate,
        onSuccessProcedureCreate,
    } = useContext(ProcedureContext);

    const {
        saveProcedure,
        loadingCreateProcedure,
        getDataCreateProcedure,
        procedureCombined,
        procedureCategories,
        setProcedureCombined,
    } = useProcedures();

    const defaultData = {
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
        is_visible: 1,
        surgeries: [],
    };

    useEffect(() => {
        getDataCreateProcedure();
    }, []);

    const [data, setData] = useState(defaultData);

    const store = () => {
        saveProcedure(data, onSuccessProcedureCreate, handleClose);
    };

    const handleClose = () => {
        hideModalProcedureCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Procedimiento"
            show={showingModalProcedureCreate}
            handleClose={handleClose}
            centered
            size="lg"
            actionButton={
                loadingCreateProcedure ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                    >
                        <i className="bx bx-loader bx-spin align-middle" />{' '}
                        Guardar
                    </button>
                ) : (
                    <button
                        type=" button"
                        className=" waves-effect btn btn-primary btn-sm"
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <FormProcedure
                data={data}
                setData={setData}
                procedureCombined={procedureCombined}
                procedureCategories={procedureCategories}
                formId={formId}
            />
        </DefaultModal>
    );
};

export default ModalCreateProcedure;
