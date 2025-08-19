import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import useAuth from '../../../hooks/useAuth';
import LazyLoading from '../../../components/LazyLoading';
import ErrorToken from './ErrorToken';
import { setCleanInputError } from '../../../helpers/forms';
import { useHistory } from 'react-router-dom';

const ChangePasswordRecoveryForm = ({ token }) => {
    const { format } = useContext(AuthContext);
    useEffect(() => {
        if (token) {
            checkTokenRecoveryPassword(String(token));
        }
    }, [token]);
    const {
        onSuccessNewPassword,
        onSuccessCheckTokenRecoveryPassword,
        checkTokenRecoveryPasswordLoading,
        successMessageChangePassword,
        errorMessageChangePassword,
        newPasswordLoading,
        checkTokenRecoveryPassword,
        setNewPassword,
    } = useAuth();

    const defaultData = {
        password: '',
        password_confirmation: '',
    };

    const [data, setData] = useState(defaultData);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        if (onSuccessNewPassword) {
            setShowModal(onSuccessNewPassword);
        }
    }, [onSuccessNewPassword]);

    const handleData = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const save = () => {
        setNewPassword(
            String(token),
            data.password,
            data.password_confirmation
        );
    };
    const history = useHistory();

    const routeChange = () => {
        let path = `/login`;
        history.push(path);
    };

    return (
        <div className="row">
            {onSuccessCheckTokenRecoveryPassword ? (
                <>
                    {successMessageChangePassword !== '' ? (
                        <div className="alert alert-primary" role="alert">
                            {successMessageChangePassword}
                        </div>
                    ) : null}
                    {errorMessageChangePassword !== '' ? (
                        <div className="alert alert-danger" role="alert">
                            {errorMessageChangePassword}
                        </div>
                    ) : null}

                    <div className="col-md-12 mb-2">
                        <h3>Cambiar Contraseña</h3>
                        <div className="form-group">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                type="password"
                                className="form-control form-control-custom"
                                id="password"
                                name="password"
                                onChange={(e) => handleData(e)}
                                value={data.password}
                                placeholder="****"
                                onFocus={setCleanInputError}
                            />
                            <div className="invalid-feedback" />
                            <div className="form-group">
                                <label htmlFor="password_confirmation">
                                    Confirmar Contraseña
                                </label>
                                <input
                                    type="password"
                                    className="form-control form-control-custom"
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    onChange={(e) => handleData(e)}
                                    value={data.password_confirmation}
                                    placeholder="****"
                                    onFocus={setCleanInputError}
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>
                    <div className="mb-3 mt-1">
                        {newPasswordLoading ? (
                            <button className="btn btn-primary w-100 disabled">
                                Cargando
                            </button>
                        ) : successMessageChangePassword !== '' ? (
                            <button
                                className="btn btn-primary w-100"
                                onClick={routeChange}
                            >
                                Volver al login
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary w-100"
                                onClick={save}
                            >
                                Confirmar
                            </button>
                        )}
                    </div>
                </>
            ) : checkTokenRecoveryPasswordLoading ? (
                <LazyLoading height="400px" />
            ) : (
                <ErrorToken />
            )}
        </div>
    );
};

export default ChangePasswordRecoveryForm;
