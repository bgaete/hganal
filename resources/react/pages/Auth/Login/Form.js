import React, { useContext, useEffect, useState } from 'react';
import { setCleanInputError, setInputError } from '../../../helpers/forms';
import useLogin from '../../../hooks/useLogin';
import LazyLoading from '../../../components/LazyLoading';
import AlertBootstrap from '../../../components/AlertBootstrap';
import { AuthContext } from '../../../context/AuthContext';

const Form = () => {
    const { showRecoveryPasswordModal } = useContext(AuthContext);

    const {
        doLogin,
        loading,
        hasError,
        setHasError,
        errorFields,
        errorMessage,
    } = useLogin();

    const [credentials, setCredentials] = useState({
        email: '',
        password: '',
    });

    useEffect(() => {
        if (errorFields) {
            for (const error in errorFields) {
                setInputError(error, errorFields[error][0], null);
            }
        }
    }, [errorFields]);

    const handleCredentials = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };

    const onSubmit = (e) => {
        e.preventDefault();
        e.stopPropagation();
        attemptLogin();
    };

    const attemptLogin = () => {
        validate();
        if (!hasError) {
            doLogin(credentials.email, credentials.password, credentials.type);
        }
    };

    const validate = () => {
        setHasError(false);
        if (!credentials.email) {
            setInputError('email', 'Por favor ingrese su correo electrónico.');
            setHasError(true);
        }
        if (!credentials.password) {
            setInputError('password', 'Por favor ingrese su contraseña.');
            setInputError(true);
        }
    };

    if (loading) return <LazyLoading height={200} />;

    return (
        <form onSubmit={onSubmit}>
            {errorMessage ? (
                <AlertBootstrap type="danger">{errorMessage}</AlertBootstrap>
            ) : null}
            <div className="mb-3">
                <label htmlFor="email" className="form-label">
                    Correo electrónico
                </label>
                <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={credentials.email}
                    onChange={handleCredentials}
                    onFocus={setCleanInputError}
                    placeholder="Ingrese su correo electrónico"
                />
                <div className="invalid-feedback" />
            </div>
            <div className="mb-2">
                <label htmlFor="password" className="form-label">
                    Contraseña
                </label>
                <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={credentials.password}
                    onChange={handleCredentials}
                    onFocus={setCleanInputError}
                    placeholder="Ingrese su contraseña"
                />
                <div className="invalid-feedback" />
            </div>

            <span
                className="font-12 pointer"
                style={{ color: '#00a8a5' }}
                onClick={showRecoveryPasswordModal}
            >
                <u>Recuperar contraseña</u>
            </span>
            <div className="mb-3 mt-1">
                <button
                    className="btn btn-primary w-100"
                    onClick={attemptLogin}
                >
                    Iniciar Sesión <i className="fa fa-sign-in-alt" />
                </button>
            </div>
        </form>
    );
};

export default Form;
