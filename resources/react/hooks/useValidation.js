import React, { useContext, useEffect, useState } from 'react';
import { ServicePavilionBudget } from '../services/Service';
import { setInputError } from '../helpers/forms';

const useValidation = () => {
    const [validEmail, setValidEmail] = useState(false);

    const getValidationEmail = (email) => {
        fetch(ServicePavilionBudget.VALIDATION_EMAIL.replace(':email', email), {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status == 'success' && data.data) {
                    setValidEmail(data.data);
                }
            });
    };

    return {
        validEmail,
        getValidationEmail,
    };
};

export default useValidation;
