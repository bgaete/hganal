import React from 'react';
import ReactDOM from 'react-dom';

const DefaultCard = ({ children, cardTitle }) => {
    return (
        <div className="card">
            <div className="card-body">
                {cardTitle ? (
                    <div className="mb-3 h4 card-title">{cardTitle}</div>
                ) : null}
                <div className="row">
                    <div className="col">{children}</div>
                </div>
            </div>
        </div>
    );
};

export default DefaultCard;

if (document.getElementById('DefaultCard')) {
    ReactDOM.render(<DefaultCard />, document.getElementById('DefaultCard'));
}
