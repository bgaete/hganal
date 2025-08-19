import React, { useContext, useEffect, useState } from 'react';
import { Alert, Modal } from 'react-bootstrap';

import { setCleanInputError } from '../../../helpers/forms';

import useAuth from '../../../hooks/useAuth';
import { AuthContext } from '../../../context/AuthContext';
import DefaultModal from '../../../components/default/DefaultModal';

const ChangePasswordModal = () => {
    const { showingChangePasswordModal, hideChangePasswordModal, auth } =
        useContext(AuthContext);

    const [success, setSuccess] = useState(false);
    const {
        changePasswordAccount,
        errorMessageChangePassword,
        onSuccessNewPassword,
    } = useAuth();

    const defaultData = {
        current_password: '',
        password: '',
        password_confirmation: '',
    };

    const [data, setData] = useState(defaultData);

    useEffect(() => {
        setSuccess(onSuccessNewPassword);
        if (onSuccessNewPassword) {
            setData(defaultData);
        }
    }, [onSuccessNewPassword]);

    const handleData = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    const save = () => {
        changePasswordAccount(
            String(auth.token),
            String(auth.userType),
            data.current_password,
            data.password,
            data.password_confirmation
        );
    };

    const handleClose = () => {
        hideChangePasswordModal();
    };

    const isFull = false;

    return (
        <DefaultModal
            title="Cambiar Contraseña"
            show={showingChangePasswordModal}
            centered={!isFull}
            backdrop="static"
            onExited={() => setSuccess(false)}
            keyboard={false}
            handleClose={handleClose}
            onHide={hideChangePasswordModal}
            actionButton={
                success ? (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm disabled"
                        onClick={hideChangePasswordModal}
                    >
                        <span>Cerrar</span>
                    </button>
                ) : (
                    <button
                        type="button"
                        className="waves-effect btn btn-primary btn-sm"
                        onClick={() => save()}
                    >
                        <span>Confirmar</span>
                    </button>
                )
            }
        >
            <div className="row">
                <div className="col-md-12 mb-2">
                    <div className="row">
                        <div className="col-md-12">
                            {errorMessageChangePassword != '' ? (
                                <Alert variant="danger">
                                    <p className="font-inter font-14  mb-0">
                                        {errorMessageChangePassword}
                                    </p>
                                    <span></span>
                                </Alert>
                            ) : null}
                            {success ? (
                                <Alert variant="success">
                                    <p className="font-inter font-14  mb-0">
                                        Contraseña cambiada con éxito
                                    </p>
                                    <span></span>
                                </Alert>
                            ) : null}
                            <div className="form-group">
                                <label htmlFor="current_password">
                                    Contraseña Actual
                                </label>
                                <input
                                    type="password"
                                    className="form-control form-control-custom"
                                    id="current_password"
                                    name="current_password"
                                    placeholder="****"
                                    onChange={(e) => handleData(e)}
                                    value={data.current_password}
                                    onFocus={setCleanInputError}
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>

                        <div className="col-md-12">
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
                            </div>
                        </div>

                        <div className="col-md-12">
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
                </div>
            </div>
        </DefaultModal>
    );
};

export default ChangePasswordModal;
