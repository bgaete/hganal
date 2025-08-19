import React, { useContext, useState } from 'react';

import { AuthContext } from '../context/AuthContext';
import { FieldsValidationException } from '../app/shared/infrastructure/exceptions/FieldsValidationException';
import { AuthEntity } from '../app/auth/domain/entities/AuthEntity';
import { ForbiddenException } from '../app/shared/infrastructure/exceptions/ForbiddenException';
import AuthController from '../app/auth/infrastructure/controllers/AuthController';
const useLogin = () => {
    const { login } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [errorFields, setErrorFields] = useState({});
    const [errorMessage, setErrorMessage] = useState(null);

    const doLogin = async (email, password, type) => {
        setLoading(true);
        setErrorMessage(null);

        const auth = await AuthController.login(email, password, type);

        if (auth instanceof FieldsValidationException) {
            setHasError(true);
            setErrorFields(auth.data);
            setErrorMessage('Error de campos');
            setLoading(false);
        }

        if (auth instanceof ForbiddenException) {
            setHasError(true);
            setErrorFields({
                email: [auth.message],
            });
            setErrorMessage(auth.message);
            setLoading(false);
        }

        if (auth instanceof AuthEntity) {
            console.log(auth);
            login(auth);
        }
    };

    return {
        doLogin,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    };
};

export default useLogin;
