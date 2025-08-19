import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { SurgeonContext } from '../context/Admin/SurgeonContext';

const useDiscountSurgeonProcedure = () => {
    const defaultDiscountSurgeonProcedure = {
        discount: '',
        procedures: [],
    };

    const [
        loadingDiscountSurgeonProcedure,
        setLoadingDiscountSurgeonProcedure,
    ] = useState(false);
    const [loadingSurgeonId, setLoadingSurgeonId] = useState(false);
    const [loadingUpdateSurgeonId, setLoadingUpdateSurgeonId] = useState(false);
    const [discountSurgeonProcedures, setDiscountSurgeonProcedures] = useState(
        defaultDiscountSurgeonProcedure
    );

    const getDiscountSurgeonProcedures = async (surgeonId) => {
        setLoadingDiscountSurgeonProcedure(true);
        fetch(
            ServiceAdmin.DISCOUNT_SURGEON_PROCEDURES.INDEX.replace(
                ':surgeonId',
                surgeonId
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setDiscountSurgeonProcedures(data.data.discount);
                    setLoadingDiscountSurgeonProcedure(false);
                }
            });
    };

    const getDiscountId = (discountId) => {
        setLoadingDiscountSurgeonProcedure(true);

        fetch(
            ServiceAdmin.DISCOUNT_SURGEON_PROCEDURES.EDIT.replace(
                ':discountId',
                discountId
            ),
            {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setDiscountSurgeonProcedures({
                        discount: data.data.discount.discount,
                        procedures: data.data.discount.discount_procedures,
                    });
                    setLoadingSurgeonId(true);
                }
            });

        setLoadingDiscountSurgeonProcedure(false);
    };

    const updateDiscountSurgeonId = (
        data,
        discountId,
        surgeonId,
        onSuccessDiscountSurgeonProcedureEdit = null,
        onExited = null,
        handleClose = null
    ) => {
        setLoadingDiscountSurgeonProcedure(true);

        fetch(
            ServiceAdmin.DISCOUNT_SURGEON_PROCEDURES.UPDATE.replace(
                ':discountId',
                discountId
            ),
            {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    surgeonId: surgeonId,
                    discount_id: discountId,
                    discount: data.discount,
                    procedures: data.procedures,
                }),
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    console.log(data.data.discount);
                    toastr.success('Descuentos a cirujanos actualizado.');
                    onSuccessDiscountSurgeonProcedureEdit();
                    handleClose();
                } else {
                    toastr.error(data.data);
                    onSuccessDiscountSurgeonProcedureEdit();
                    onExited();
                    setLoadingDiscountSurgeonProcedure(false);
                }
            });

        setLoadingDiscountSurgeonProcedure(false);
    };

    const destroyDiscountSurgeonProcedure = (
        id,
        getAllDiscountSurgeonProcedures = null
    ) => {
        SweetAlert.fire({
            title: '¿Estas seguro?',
            html:
                'Si eliminas <b>' +
                name +
                '</b>, la información será irrecuperable.',
            icon: 'warning',
            imageSize: '120x120',
            showCancelButton: true,
            confirmButtonColor: '#92c755',
            cancelButtonColor: '#f22314 ',
            confirmButtonText: 'Si, eliminar!',
            cancelButtonText: 'No, cancelar!',
            reverseButtons: false,
        }).then((result) => {
            if (result.value) {
                fetch(
                    ServiceAdmin.DISCOUNT_SURGEON_PROCEDURES.DESTROY.replace(
                        ':id',
                        id
                    ),
                    {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                    }
                )
                    .then((response) => response.json())
                    .then((data) => {
                        if (data.status === 'success') {
                            toastr.success(
                                'Descuento eliminado correctamente.'
                            );
                            getAllDiscountSurgeonProcedures();
                        } else {
                            toastr.error(
                                'No se ha podido eliminar el descuento.'
                            );
                            getAllDiscountSurgeonProcedures();
                        }
                    });
            }
        });
    };

    return {
        discountSurgeonProcedures,
        loadingSurgeonId,
        setLoadingSurgeonId,
        getDiscountSurgeonProcedures,
        getDiscountId,
        updateDiscountSurgeonId,
        destroyDiscountSurgeonProcedure,
        loadingUpdateSurgeonId,
        loadingDiscountSurgeonProcedure,
        setLoadingDiscountSurgeonProcedure,
        setDiscountSurgeonProcedures,
    };
};

export default useDiscountSurgeonProcedure;
