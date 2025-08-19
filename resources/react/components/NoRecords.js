import React from 'react';

const NoRecords = ({ type = 'primary', message = 'No existen registros.' }) => {
    return (
        <div
            className={`mb-0 alert alert-${type} fade show text-center`}
            role="alert"
        >
            <span className="font-12">{message}</span>
        </div>
    );
};

export default NoRecords;
