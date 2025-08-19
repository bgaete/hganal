import React from 'react';
import logoDarkFull from '../../../assets/images/logos/logo-dark-full.svg';

const AuthLayout = (props) => {
    return (
        <div className="container">
            <div className="row justify-content-center vh-100">
                <div className="col-lg-4 col-md-6 col-12 my-auto">
                    <div className="card my-auto">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-12 px-5 py-3">
                                    <img
                                        src={logoDarkFull}
                                        alt="Clínica huinganal"
                                        width="100%"
                                    />
                                </div>
                                <div className="col-12">
                                    <hr />
                                </div>

                                <div className="col-12">{props.children}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
