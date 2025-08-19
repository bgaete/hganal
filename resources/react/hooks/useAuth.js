import { useState } from 'react';
import {ServiceAdmin, ServiceAuth} from '../services/Service';
import { setInputError } from '../helpers/forms';
import useFetch from "./helpers/useFetch";

const useAuth = () => {
    const [hasError, setHasError] = useState(false);

    const [
        sendTokenRecoveryPasswordLoading,
        setSendTokenRecoveryPasswordLoading,
    ] = useState(false);
    const [
        onSuccessSendTokenRecoveryPassword,
        setOnSuccessSendTokenRecoveryPassword,
    ] = useState(false);
    const [
        checkTokenRecoveryPasswordLoading,
        setCheckTokenRecoveryPasswordLoading,
    ] = useState(false);
    const [
        onSuccessCheckTokenRecoveryPassword,
        setOnSuccessCheckTokenRecoveryPassword,
    ] = useState(false);
    const [newPasswordLoading, setNewPasswordLoading] = useState(false);
    const [onSuccessNewPassword, setOnSuccessNewPassword] = useState(false);
    const [errorMessageChangePassword, setErrorMessageChangePassword] =
        useState('');
    const [errorMessageSendToken, setErrorMessageSendToken] = useState('');
    const [successMessageChangePassword, setSuccessMessageChangePassword] =
        useState('');

    const setNewPassword = (token, password, passwordConfirmation) => {
        setNewPasswordLoading(false);
        setOnSuccessNewPassword(false);
        setErrorMessageChangePassword('');
        setSuccessMessageChangePassword('');

        fetch(ServiceAuth.SET_NEW_PASSWORD, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                token: token,
                password: password,
                password_confirmation: passwordConfirmation,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setNewPasswordLoading(false);

                if (data.status === 'success') {
                    setOnSuccessNewPassword(true);
                    setSuccessMessageChangePassword(
                        'Contraseña cambiada con éxito, por favor intente ingresar'
                    );
                }
                if (
                    data.status === 'validate' ||
                    data.status === 'fields_validation'
                ) {
                    for (const error in data.data) {
                        setInputError(error, data.data[error][0]);
                    }
                }

                if (data.status === 'error') {
                    setErrorMessageChangePassword(
                        'Ocurrió un error al validar el cambio de contraseña'
                    );
                }
            });
    };

    const changePasswordAccount = (
        token,
        userType,
        currentPassword,
        password,
        passwordConfirmation
    ) => {
        setNewPasswordLoading(false);
        setOnSuccessNewPassword(false);
        setErrorMessageChangePassword('');
        fetch(ServiceAuth.CHANGE_PASSWORD, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token ?? '',
            },
            body: JSON.stringify({
                user_type: userType,
                current_password: currentPassword,
                password: password,
                password_confirmation: passwordConfirmation,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setNewPasswordLoading(false);

                if (data.status === 'success') {
                    setOnSuccessNewPassword(true);
                    setSuccessMessageChangePassword(
                        'Contraseña cambiada con éxito'
                    );
                }
                if (
                    data.status === 'validate' ||
                    data.status === 'fields_validation'
                ) {
                    for (const error in data.data) {
                        setInputError(error, data.data[error][0]);
                    }
                }

                if (data.status === 'error') {
                    setErrorMessageChangePassword(data.message);
                }
            });
    };

    const sendTokenRecoveryPassword = (email) => {
        setSendTokenRecoveryPasswordLoading(true);
        setOnSuccessSendTokenRecoveryPassword(false);
        setErrorMessageSendToken('');
        fetch(ServiceAuth.SEND_TOKEN_RECOVERY_PASSWORD, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setSendTokenRecoveryPasswordLoading(false);

                if (data.status === 'success') {
                    setOnSuccessSendTokenRecoveryPassword(true);
                }
                if (data.status === 'error') {
                    setErrorMessageSendToken(data.message);
                }
                if (
                    data.status === 'validate' ||
                    data.status === 'fields_validation'
                ) {
                    for (const error in data.data) {
                        setInputError(error, data.data[error][0]);
                    }
                }
            });
    };

    const checkTokenRecoveryPassword = (token) => {
        setCheckTokenRecoveryPasswordLoading(true);
        setOnSuccessCheckTokenRecoveryPassword(false);

        fetch(ServiceAuth.CHECK_TOKEN_RECOVERY_PASSWORD, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                token: token,
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                setCheckTokenRecoveryPasswordLoading(false);

                if (data.status === 'success') {
                    setOnSuccessCheckTokenRecoveryPassword(true);
                }
            });
    };

    return {
        setNewPassword,
        sendTokenRecoveryPassword,
        checkTokenRecoveryPassword,
        errorMessageChangePassword,
        changePasswordAccount,
        errorMessageSendToken,
        hasError,
        setHasError,
        sendTokenRecoveryPasswordLoading,
        onSuccessSendTokenRecoveryPassword,
        checkTokenRecoveryPasswordLoading,
        onSuccessCheckTokenRecoveryPassword,
        successMessageChangePassword,
        newPasswordLoading,
        onSuccessNewPassword,
    };
};

export default useAuth;
