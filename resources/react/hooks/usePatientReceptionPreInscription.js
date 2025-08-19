import React, { useContext, useState } from 'react';
import { ServicePublicPatient } from '../services/Service';
import { setInputError } from '../helpers/forms';
import { AuthContext } from '../context/AuthContext';
import { getFormData } from '../helpers/globalUtils';

const usePatientReception = () => {
    const [pavilionReservationsReception, setPavilionReservationsReception] =
        useState(null);

    const [
        loadingStorePatientReceptionPreInscription,
        setLoadingStorePatientReceptionPreInscription,
    ] = useState(false);

    const [
        loadingPavilionReceptionByToken,
        setLoadingPavilionReceptionByToken,
    ] = useState(false);

    const { auth } = useContext(AuthContext);

    const getPavilionReservationByToken = async (token) => {
        setLoadingPavilionReceptionByToken(true);

        fetch(
            ServicePublicPatient.PATIENT_RECEPTION_PRE_INSCRIPTION.BY_TOKEN.replace(
                ':token',
                token
            ),
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setPavilionReservationsReception(
                        data.data.pavilion_reservation
                    );
                }
                setLoadingPavilionReceptionByToken(false);
            });
    };

    const storePatientReceptionPreInscription = (
        patientReceptionStore,
        onSuccessPatientReceptionStore = null,
        handleClose = null
    ) => {
        let formData = getFormData(patientReceptionStore);

        setLoadingStorePatientReceptionPreInscription(true);
        fetch(ServicePublicPatient.PATIENT_RECEPTION_PRE_INSCRIPTION.STORE, {
            method: 'POST',
            headers: {
                // 'Content-Type': 'application/json',
            },
            body: formData,
        })
            .then((response) => response.json())
            .then((_patientReception) => {
                if (
                    _patientReception &&
                    _patientReception.status === 'success'
                ) {
                    toastr.success('Datos ingresados con éxito.');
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
                    setLoadingStorePatientReceptionPreInscription(false);
                }
            });

        setLoadingStorePatientReceptionPreInscription(false);
    };

    return {
        getPavilionReservationByToken,
        storePatientReceptionPreInscription,
        loadingStorePatientReceptionPreInscription,
        loadingPavilionReceptionByToken,
        pavilionReservationsReception,
    };
};

export default usePatientReception;
