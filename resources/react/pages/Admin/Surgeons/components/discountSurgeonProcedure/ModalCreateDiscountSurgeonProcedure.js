import React, { useState, useContext, useEffect } from 'react';
import DefaultModal from '../../../../../components/default/DefaultModal';
import { SurgeonContext } from '../../../../../context/Admin/SurgeonContext';
import FormDiscountSurgeonProcedure from './FormDiscountSurgeonProcedure';
import { ServiceAdmin } from '../../../../../services/Service';
import useSurgeons from '../../../../../hooks/useSurgeons';

const ModalCreateDiscountSurgeonProcedure = () => {
    const formId = 'discount-create-';

    const {
        showingModalDiscountSurgeonProcedureCreate,
        hideModalDiscountSurgeonProcedureCreate,
        onSuccessDiscountSurgeonProcedureCreate,
        surgeonId,
    } = useContext(SurgeonContext);

    const { setLoadingSurgeons } = useSurgeons();

    const defaultData = {
        discount: '',
        procedures: [],
    };

    const [data, setData] = useState(defaultData);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        setData({
            ...data,
            ['surgeon_id']: surgeonId,
        });
    }, [surgeonId]);

    const store = () => {
        setSending(true);
        fetch(
            ServiceAdmin.DISCOUNT_SURGEON_PROCEDURES.STORE.replace(
                ':surgeonId',
                surgeonId
            ),
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    discount: data.discount,
                    procedures: data.procedures,
                }),
            }
        )
            .then((response) => response.json())
            .then((data) => {
                setLoadingSurgeons(true);
                if (data.status == 'success') {
                    toastr.success('Decuentos registrado correctamente.');
                    onSuccessDiscountSurgeonProcedureCreate();
                    handleClose();
                } else {
                    toastr.error(data.message);
                }
            });

        setLoadingSurgeons(false);
        setSending(false);
    };

    const handleClose = () => {
        hideModalDiscountSurgeonProcedureCreate();
        setData(defaultData);
    };

    return (
        <DefaultModal
            title="Nuevo descuento"
            show={showingModalDiscountSurgeonProcedureCreate}
            handleClose={handleClose}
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
                        onClick={store}
                    >
                        <i className=" fa fa-save" /> Guardar
                    </button>
                )
            }
        >
            <FormDiscountSurgeonProcedure
                data={data}
                setData={setData}
                formId={formId}
            />
        </DefaultModal>
    );
};

export default ModalCreateDiscountSurgeonProcedure;
