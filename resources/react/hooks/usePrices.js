import React, { useContext, useEffect, useState } from 'react';
import { ServiceAdmin, ServicePavilionReservation } from '../services/Service';
const usePrices = () => {
    const [loading, setLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);
    const [prices, setPrices] = useState(null);
    const [total, setTotal] = useState(null);

    const getCalculePrice = async (data) => {
        setLoading(true);
        fetch(ServicePavilionReservation.VERIFICATION.CALCULE_PRICE, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        })
            .then((response) => response.json())
            .then((response) => {
                if (response.status === 'success') {
                    setPrices(response.data.calcules_prices);
                    setTotal(response.data.calcules_prices.totals.total);
                }
            });

        setLoading(false);
    };
    return {
        getCalculePrice,
        prices,
        total,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default usePrices;
