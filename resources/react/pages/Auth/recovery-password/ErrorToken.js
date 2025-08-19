import React, { useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext';

const ErrorToken = () => {
    const { showRecoveryPasswordModal } = useContext(AuthContext);
    return (
        <div className="row">
            <div className="col-12">
                <div className="panel panel-cart mb-3">
                    <div className="panel-body">
                        <div className="text-center">
                            <h2 className="font-inter font-36 lh-34 bold color-F70000 pb-4">
                                Token Inválido
                            </h2>
                            <p className="font-inter font-14 regular color-000000">
                                El link no es válido o ya ha caducado, por favor
                                solicita una nueva recuperación de contraseña.
                            </p>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-md-12 py-4">
                                <button
                                    className="btn btn-black btn-block"
                                    onClick={showRecoveryPasswordModal}
                                >
                                    <span className="font-14 px-5">
                                        Recuperar contraseña
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorToken;
