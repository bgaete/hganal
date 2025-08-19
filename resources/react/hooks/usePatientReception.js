import React, { useContext, useState } from 'react';
import { ServiceAdmin } from '../services/Service';
import SweetAlert from 'sweetalert2';
import { setInputError } from '../helpers/forms';
import moment from 'moment';
import { AuthContext } from '../context/AuthContext';
import { getFormData } from '../helpers/globalUtils';

const usePatientReception = () => {
    const defaultPatientReception = {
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
        emergency_email: '',
    };

    const [
        loadingPavilionReservationsReception,
        setLoadingPavilionReservationsReception,
    ] = useState(false);
    const [pavilionReservationsReception, setPavilionReservationsReception] =
        useState([]);
    const [loadingPatientReceptionId, setLoadingPatientReceptionId] =
        useState(false);
    const [
        loadingUpdatePatientReceptionId,
        setLoadingUpdatePatientReceptionId,
    ] = useState(false);
    const [loadingStorePatientReception, setLoadingStorePatientReceptionId] =
        useState(false);
    const [patientReception, setPatientReception] = useState(
        defaultPatientReception
    );
    const { auth } = useContext(AuthContext);

    const getPavilionReservationPatientReceptions = async (
        status = 'ACCEPTED'
    ) => {
        setLoadingPavilionReservationsReception(true);

        fetch(
            ServiceAdmin.PATIENT_RECEPTION.INDEX.replace(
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
                    setPavilionReservationsReception(
                        data.data.pavilion_reservations
                    );
                }
                setLoadingPavilionReservationsReception(true);
            });
    };

    const updatePatientReceptionId = (
        patientReceptionUpdate,
        patientReceptionId,
        onSuccessPatientReceptionEdit = null,
        handleClose = null
    ) => {
        setLoadingUpdatePatientReceptionId(true);

        let formData = getFormData(patientReceptionUpdate);

        fetch(
            ServiceAdmin.PATIENT_RECEPTION.UPDATE.replace(
                ':id',
                patientReceptionId
            ),
            {
                method: 'POST',
                headers: {
                    // 'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + auth.token ?? '',
                },
                body: formData,
            }
        )
            .then((response) => response.json())
            .then((_patientReception) => {
                if (
                    _patientReception &&
                    _patientReception.status === 'success'
                ) {
                    toastr.success(
                        'Solicitud marcada como paciente recepcionado.'
                    );
                    onSuccessPatientReceptionEdit();
                    handleClose();
                } else {
                    if (_patientReception.status == 'fields_validation') {
                        Object.entries(_patientReception.data).forEach(
                            (itemPatientReception, key) => {
                                setInputError(
                                    itemPatientReception[0],
                                    itemPatientReception[1][0]
                                );
                            }
                        );
                    }
                    toastr.error(_patientReception.message);
                    setLoadingUpdatePatientReceptionId(false);
                }
            });

        setLoadingUpdatePatientReceptionId(false);
    };

    const storePatientReception = (
        patientReceptionStore,
        onSuccessPatientReceptionStore = null,
        handleClose = null
    ) => {
        let formData = getFormData(patientReceptionStore);

        setLoadingStorePatientReceptionId(true);
        fetch(ServiceAdmin.PATIENT_RECEPTION.STORE, {
            method: 'POST',
            headers: {
                // 'Content-Type': 'application/json',
                Authorization: 'Bearer ' + auth.token ?? '',
            },
            body: formData,
        })
            .then((response) => response.json())
            .then((_patientReception) => {
                if (
                    _patientReception &&
                    _patientReception.status === 'success'
                ) {
                    toastr.success('Paciente Actualizado.');
                    onSuccessPatientReceptionStore();
                    handleClose();
                } else {
                    if (_patientReception.status == 'fields_validation') {
                        Object.entries(_patientReception.data).forEach(
                            (itemPatientReception, key) => {
                                setInputError(
                                    itemPatientReception[0],
                                    itemPatientReception[1][0]
                                );
                            }
                        );
                    }
                    toastr.error(_patientReception.message);
                    setLoadingStorePatientReceptionId(false);
                }
            });

        setLoadingStorePatientReceptionId(false);
    };

    return {
        updatePatientReceptionId,
        getPavilionReservationPatientReceptions,
        storePatientReception,
        loadingPavilionReservationsReception,
        pavilionReservationsReception,
        loadingPatientReceptionId,
        loadingUpdatePatientReceptionId,
        loadingStorePatientReception,
        patientReception,
        setPavilionReservationsReception,
    };
};

export default usePatientReception;
