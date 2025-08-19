import React, { useContext, useState, useEffect } from 'react';
import DefaultModal from '../../../../components/default/DefaultModal';
import FormSupply from './FormSupply';
import { SupplyContext } from '../../../../context/Admin/SupplyContext';
import LazyLoading from '../../../../components/LazyLoading';
import useSupplies from '../../../../hooks/useSupply';

const ModalEditSupply = () => {
    const formId = 'supplies-edit-';
    const {
        loadingUpdateSupplyId,
        updateSupplyId,
        supply,
        setSupply,
        loadingDataEditSupply,
        getDataEditSupply,
        supplyCategories,
        supplyCombined,
    } = useSupplies();

    const defaultSupply = {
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

    const {
        showingModalSupplyEdit,
        hideModalSupplyEdit,
        supplyId,
        onSuccessSupplyEdit,
    } = useContext(SupplyContext);

    useEffect(() => {
        if (supplyId) {
            edit();
        }
    }, [supplyId]);

    const edit = () => {
        getDataEditSupply(supplyId);
    };

    const update = () => {
        updateSupplyId(supply, supplyId, onSuccessSupplyEdit, handleClose);
    };

    const handleClose = () => {
        hideModalSupplyEdit();
    };

    const onExited = () => {
        setSupply(defaultSupply);
    };

    return (
        <DefaultModal
            title={`Editar ${supply ? supply.first_name : ''}`}
            show={showingModalSupplyEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                loadingUpdateSupplyId ? (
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
            {loadingDataEditSupply ? (
                <FormSupply
                    data={supply}
                    supplyCategories={supplyCategories}
                    supplyCombined={supplyCombined}
                    setData={setSupply}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditSupply;
