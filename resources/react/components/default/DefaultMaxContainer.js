import React from 'react';
import ReactDOM from 'react-dom';

const DefaultMaxContainer = (props) => {
    return (
        <div className="row">
            <div className="col-md-12 d-flex">
                <div className="mx-auto w-100" style={{ maxWidth: '1120px' }}>
                    <div className="row">
                        <div className="col-12">{props.children}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DefaultMaxContainer;
