import React, { useContext, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import moment from 'moment';
import { AuthContext } from '../context/AuthContext';
import { getFormData } from '../helpers/globalUtils';

const usePavilionReservationToConfirmation = () => {
    const defaultPavilionReservationToConfirmation = {
        id_number: '',
        id_number_type: 'RUT',
        first_name: '',
        last_name: '',
        second_last_name: '',
        email: '',
        address: '',
        phone_code: '+56',
        phone: '',
        contact_name: '',
        contact_phone_code: '+56',
        contact_phone: '',
        birthdate: '',
    };

    const [
        loadingPavilionReservationsToConfirmations,
        setLoadingPavilionReservationsToConfirmation,
    ] = useState(false);
    const [
        pavilionReservationsToConfirmations,
        setPavilionReservationsToConfirmation,
    ] = useState([]);
    const [
        loadingUpdatePavilionReservationToConfirmationId,
        setLoadingUpdatePavilionReservationToConfirmationId,
    ] = useState(false);
    const [procedures, setProcedures] = useState([]);
    const [loadingProcedures, setLoadingProcedures] = useState(false);
    const { auth } = useContext(AuthContext);

    const getPavilionReservationToConfirmations = async (
        status = 'PATIENT_RECEIVED'
    ) => {
        setLoadingPavilionReservationsToConfirmation(true);

        fetch(
            ServiceAdmin.PAVILION_REQUEST_TO_CONFIRM.INDEX.replace(
                ':reservation_status',
                status
            ),
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + auth.token ?? '',
                },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPavilionReservationsToConfirmation(
                        data.data.pavilion_reservations
                    );
                }
                setLoadingPavilionReservationsToConfirmation(true);
            });
    };

    const getProcedures = async () => {
        setLoadingProcedures(true);

        fetch(ServiceAdmin.PAVILION_REQUEST_TO_CONFIRM.PROCEDURES, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    let procedures = data.data.procedures.map((item) => {
                        return { value: item.id, label: item.name };
                    });
                    setProcedures(procedures);
                }
                setLoadingProcedures(true);
            });
    };

    const updatePavilionReservationToConfirmationId = (
        pavilionReservationToConfirmationUpdate,
        onSuccessPavilionReservationToConfirmationEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdatePavilionReservationToConfirmationId(true);

        let formData = getFormData(pavilionReservationToConfirmationUpdate);

        fetch(
            ServiceAdmin.PAVILION_REQUEST_TO_CONFIRM.UPDATE.replace(
                ':id',
                pavilionReservationToConfirmationUpdate.id
            ),
            {
                method: 'POST',
                headers: {
                    Authorization: 'Bearer ' + auth.token ?? '',
                },
                body: formData,
            }
        )
            .then((response) => response.json())
            .then((_pavilionReservationToConfirmation) => {
                if (
                    _pavilionReservationToConfirmation &&
                    _pavilionReservationToConfirmation.status === 'success'
                ) {
                    toastr.success('Solicitud marcada cirugía realizada.');
                    onSuccessPavilionReservationToConfirmationEdit();
                    handleClose();
                } else {
                    if (
                        _pavilionReservationToConfirmation.status ==
                        'fields_validation'
                    ) {
                        Object.entries(
                            _pavilionReservationToConfirmation.data
                        ).forEach(
                            (itemPavilionReservationToConfirmation, key) => {
                                setInputError(
                                    itemPavilionReservationToConfirmation[0],
                                    itemPavilionReservationToConfirmation[1][0]
                                );
                            }
                        );
                    }
                    toastr.error(_pavilionReservationToConfirmation.message);
                    setLoadingUpdatePavilionReservationToConfirmationId(false);
                }
            });

        setLoadingUpdatePavilionReservationToConfirmationId(false);
    };

    return {
        updatePavilionReservationToConfirmationId,
        getPavilionReservationToConfirmations,
        getProcedures,
        procedures,
        loadingPavilionReservationsToConfirmations,
        pavilionReservationsToConfirmations,
        loadingUpdatePavilionReservationToConfirmationId,
        setPavilionReservationsToConfirmation,
    };
};

export default usePavilionReservationToConfirmation;
