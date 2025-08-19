import React from 'react';
import loader from '../assets/images/loaders/loader.svg';
import cargando from '../assets/images/loaders/cargando.svg';

const LazyLoading = ({ height = '100vh' }) => {
    let style = {};
    if (height) {
        style = {
            height: height,
        };
    }

    return (
        <div className="w-100 d-flex" style={style}>
            <div className="m-auto text-center">
                {/*<div className="spinner-border text-secondary" role="status">*/}
                {/*    <span className="sr-only">Loading...</span>*/}
                {/*</div>*/}

                {/*<br/>*/}
                <img className="py-2" src={loader} alt="eTicket" />
                <br />
                <img src={cargando} alt="eTicket" />
            </div>
        </div>
    );
};

export default LazyLoading;
