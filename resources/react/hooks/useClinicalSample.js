import React, { useState } from 'react';
import { ServicePavilionReservation } from '../services/Service';

const useClinicalSamples = () => {
    const [loadingClinicalSamples, setLoadingClinicalSamples] = useState(false);
    const [clinicalSamples, setClinicalSamples] = useState(0);
    useState(false);

    const getClinicalSamples = async (procedures_ids) => {
        setLoadingClinicalSamples(true);
        await fetch(ServicePavilionReservation.GET_CLINICAL_SAMPLES, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ procedures_ids: procedures_ids }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    setClinicalSamples(data.data.clinicalSamples);
                    setLoadingClinicalSamples(false);
                }
            });
    };

    return {
        clinicalSamples,
        loadingClinicalSamples,
        getClinicalSamples,
    };
};

export default useClinicalSamples;
