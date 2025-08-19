import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

const ActiveControl = ({ status, id = 1, callback }) => {
    const [active, setActive] = useState(status);

    useEffect(() => {
        setActive(status);
    }, []);

    return (
        <div className="square-switch d-flex">
            <input
                type="checkbox"
                id={`active_${id}`}
                switch="bool"
                checked={active}
                onChange={() => {
                    setActive(!active);
                    callback();
                }}
            />
            <label
                className="my-auto"
                htmlFor={`active_${id}`}
                data-on-label="Si"
                data-off-label="No"
            />
        </div>
    );
};

export default ActiveControl;

if (document.getElementById('ActiveControl')) {
    ReactDOM.render(
        <ActiveControl />,
        document.getElementById('ActiveControl')
    );
}
