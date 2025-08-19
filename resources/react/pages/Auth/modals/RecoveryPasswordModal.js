import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import DefaultModal from '../../../components/default/DefaultModal';
import useAuth from '../../../hooks/useAuth';
import { setCleanInputError } from '../../../helpers/forms';
import { v4 as uuid } from 'uuid';

const RecoveryPasswordModal = () => {
    const { showingRecoveryPasswordModal, hideRecoveryPasswordModal } =
        useContext(AuthContext);

    const {
        sendTokenRecoveryPassword,
        sendTokenRecoveryPasswordLoading,
        onSuccessSendTokenRecoveryPassword,
        errorMessageSendToken,
    } = useAuth();
    const [email, setEmail] = useState('');
    const [cancelButtonText, setCancelButtonText] = useState('Cancelar');
    const [success, setSuccess] = useState(false);

    const handleData = (e) => {
        setEmail(e.target.value);
    };
    const attemptLogin = () => {
        sendTokenRecoveryPassword(email);
    };
    useEffect(() => {
        setSuccess(onSuccessSendTokenRecoveryPassword);
        if (onSuccessSendTokenRecoveryPassword) {
            setCancelButtonText('Cerrar');
            setEmail('');
        }
    }, [onSuccessSendTokenRecoveryPassword]);

    const onExit = () => {
        setSuccess(false);
    };
    return (
        <DefaultModal
            title="Recuperar Contraseña"
            show={showingRecoveryPasswordModal}
            handleClose={hideRecoveryPasswordModal}
            centered
            size="xs"
            cancelButtonText={cancelButtonText}
            onExited={onExit}
            actionButton={
                !success ? (
                    sendTokenRecoveryPasswordLoading ? (
                        <button className="btn btn-primary disabled">
                            <span>Enviando ...</span>
                        </button>
                    ) : (
                        <button
                            onClick={attemptLogin}
                            className="btn btn-primary"
                        >
                            <span>Confirmar</span>
                        </button>
                    )
                ) : null
            }
        >
            <div className="container">
                {!success ? (
                    <div className="row">
                        <div className="col-md-12">
                            <div className="form-group">
                                <p className="font-inter font-16 color-484848">
                                    Proporciona el email de tu cuenta para poder
                                    recuperar la contraseña
                                </p>
                                {errorMessageSendToken !== '' ? (
                                    <div
                                        className="alert alert-danger"
                                        role="alert"
                                    >
                                        {errorMessageSendToken}
                                    </div>
                                ) : null}

                                <label htmlFor="email">Email</label>
                                <input
                                    type="text"
                                    className="form-control form-control-custom"
                                    id="email"
                                    name="email"
                                    placeholder="email@gmail.com"
                                    value={email}
                                    onChange={handleData}
                                    onFocus={setCleanInputError}
                                />
                                <div className="invalid-feedback" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div key={uuid()} className="col-md-12">
                        {/*<div className="text-center">*/}
                        {/*    <Icon path={check} />{' '}*/}
                        {/*</div>*/}
                        <p className="font-inter font-16 color-484848 mt-4">
                            Hemos enviado un correo donde puede recuperar su
                            contraseña
                        </p>
                    </div>
                )}
            </div>
        </DefaultModal>
    );
};

export default RecoveryPasswordModal;
