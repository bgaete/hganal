import React, { useEffect, useState } from 'react';

const AlertBootstrap = (props) => {
    const [icon, setIcon] = useState('mdi mdi-bullseye-arrow me-2');
    const [colorClass, setColorClass] = useState('primary');

    useEffect(() => {
        handleType(props.type);
    }, [props.type]);

    const handleType = (type) => {
        switch (type) {
            case 'primary':
                setColorClass('primary');
                setIcon('mdi mdi-bullseye-arrow me-2');
                break;
            case 'secondary':
                setColorClass('secondary');
                setIcon('mdi mdi-grease-pencil me-2');
                break;
            case 'success':
                setColorClass('success');
                setIcon('mdi mdi-check-all me-2');
                break;
            case 'danger':
                setColorClass('danger');
                setIcon('mdi mdi-block-helper me-2');
                break;
            case 'warning':
                setColorClass('warning');
                setIcon('mdi mdi-alert-outline me-2');
                break;
            case 'info':
                setColorClass('info');
                setIcon('mdi mdi-alert-circle-outline me-2');
                break;
        }
    };

    return (
        <div className={`alert alert-${colorClass}`} role="alert">
            {props.whitIcon ? <i className={icon} /> : null}
            {props.children}
        </div>
    );
};

export default AlertBootstrap;
