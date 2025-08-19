import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import FormDiscountSurgeonProcedure from './FormDiscountSurgeonProcedure';
import LazyLoading from '../../../../../components/LazyLoading';
import useDiscountSurgeonProcedure from '../../../../../hooks/useDiscountSurgeonProcedure';

const ModalEditDiscountSurgeonProcedure = () => {
    const formId = 'discount-edit-';

    const {
        surgeonId,
        discountId,
        showingModalDiscountSurgeonProcedureEdit,
        onSuccessDiscountSurgeonProcedureEdit,
        hideModalDiscountSurgeonProcedureEdit,
        setSelectedProcedures,
    } = useContext(SurgeonContext);

    const {
        setDiscountSurgeonProcedures,
        discountSurgeonProcedures,
        getDiscountId,
        setLoadingDiscountSurgeonProcedure,
        updateDiscountSurgeonId,
    } = useDiscountSurgeonProcedure();

    const defaultData = {
        discount_id: '',
        procedures: [],
    };

    useEffect(() => {
        if (discountId) {
            edit();
        }
    }, [discountId]);

    const edit = () => {
        getDiscountId(discountId);
    };

    const update = () => {
        setSending(true);
        updateDiscountSurgeonId(
            data,
            discountId,
            surgeonId,
            onSuccessDiscountSurgeonProcedureEdit,
            onExited,
            handleClose
        );
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        setData({
            ...data,
            ['discount_id']: discountId,
        });
    }, [discountId]);

    useEffect(() => {
        setData({
            ...data,
            discount: discountSurgeonProcedures.discount,
            procedures: discountSurgeonProcedures.procedures,
        });
    }, [discountSurgeonProcedures]);

    const handleClose = () => {
        hideModalDiscountSurgeonProcedureEdit();
        setData(defaultData);
    };

    const onExited = () => {
        setDiscountSurgeonProcedures(defaultData);
        setLoadingDiscountSurgeonProcedure(false);
        setSending(false);
    };

    return (
        <DefaultModal
            title="Editar descuento"
            show={showingModalDiscountSurgeonProcedureEdit}
            handleClose={handleClose}
            onExited={onExited}
            centered
            size="lg"
            actionButton={
                sending ? (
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
                        onClick={update}
                    >
                        <i className=" fa fa-save" /> Actualizar
                    </button>
                )
            }
        >
            {setLoadingDiscountSurgeonProcedure ? (
                <FormDiscountSurgeonProcedure
                    data={data}
                    setData={setData}
                    formId={formId}
                />
            ) : (
                <LazyLoading height={200} />
            )}
        </DefaultModal>
    );
};

export default ModalEditDiscountSurgeonProcedure;
