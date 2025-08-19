import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormSupply from './FormSupply';
import { SupplyContext } from '../../../../context/Admin/SupplyContext';
import useSupplies from '../../../../hooks/useSupply';

const ModalCreateSupply = () => {
    const formId = 'supplies-create-';

    const {
        showingModalSupplyCreate,
        hideModalSupplyCreate,
        onSuccessSupplyCreate,
    } = useContext(SupplyContext);

    const {
        saveSupply,
        loadingCreateSupply,
        getDataCreateSupply,
        supplyCombined,
        supplyCategories,
        setSupplyCombined,
    } = useSupplies();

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
        surgeries: [],
    };

    useEffect(() => {
        getDataCreateSupply();
    }, []);

    const [data, setData] = useState(defaultData);

    const store = () => {
        saveSupply(data, onSuccessSupplyCreate, handleClose);
    };

    const handleClose = () => {
        hideModalSupplyCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo Insumo"
            show={showingModalSupplyCreate}
            handleClose={handleClose}
            centered
            size="lg"
            actionButton={
                loadingCreateSupply ? (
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
            <FormSupply
                data={data}
                setData={setData}
                supplyCombined={supplyCombined}
                supplyCategories={supplyCategories}
                formId={formId}
            />
        </DefaultModal>
    );
};

export default ModalCreateSupply;
