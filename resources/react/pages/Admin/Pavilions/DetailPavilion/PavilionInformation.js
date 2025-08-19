import React from 'react';

const PatientInformation = ({ pavilion }) => {
    return (
        <div className="col-md-12">
            <div className="row">
             
                <div className="col-md-12 text-center d-flex">
                    <div className="mx-auto">
                        <label className="font-size-18">{pavilion.name}</label>
                    </div>
                </div>
                <div className="col-md-12 text-center d-flex">
                    <div className="mx-auto">
                        <label className="font-size-18">{pavilion.code}</label>
                    </div>
                </div>

                <div className="col-md-12 text-center d-flex">
                    <div className="mx-auto">
                        <label className="font-size-18">
                            {pavilion.description}
                        </label>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default PatientInformation;
